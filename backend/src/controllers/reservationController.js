/**
 * Reservation Controller
 * Handles all reservation CRUD operations with availability checking
 * and table assignment logic.
 */

const prisma = require('../models/prismaClient');

/**
 * Helper: Find an available table for a given date/time/guests combination.
 * Checks for tables not already booked at the requested slot.
 * @param {string} date - YYYY-MM-DD
 * @param {string} time - HH:MM
 * @param {number} guests - number of guests
 * @returns {object|null} - Available table or null
 */
async function findAvailableTable(date, time, guests) {
  // Get IDs of tables already booked for this date and time
  const bookedReservations = await prisma.reservation.findMany({
    where: {
      date,
      time,
      status: { in: ['pending', 'confirmed'] },
      tableId: { not: null },
    },
    select: { tableId: true },
  });

  const bookedTableIds = bookedReservations.map((r) => r.tableId);

  // Find the smallest available table that can fit the party
  const availableTable = await prisma.table.findFirst({
    where: {
      capacity: { gte: guests },
      id: { notIn: bookedTableIds.length > 0 ? bookedTableIds : [-1] },
    },
    orderBy: { capacity: 'asc' }, // Assign smallest suitable table to optimize space
  });

  return availableTable;
}

/**
 * POST /api/reservations
 * Creates a new reservation after validating input and checking table availability.
 */
async function createReservation(req, res) {
  try {
    const { customerName, phone, date, time, guests } = req.body;

    // ── Input Validation ──────────────────────────────────
    if (!customerName || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: name, phone, date, time, guests',
      });
    }

    const guestCount = parseInt(guests, 10);
    if (isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
      return res.status(400).json({
        success: false,
        message: 'Guests must be a number between 1 and 20',
      });
    }

    // Ensure reservation is in the future
    const reservationDateTime = new Date(`${date}T${time}`);
    if (reservationDateTime < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Reservation must be for a future date and time',
      });
    }

    // ── Availability Check & Table Assignment ─────────────
    const availableTable = await findAvailableTable(date, time, guestCount);

    if (!availableTable) {
      return res.status(409).json({
        success: false,
        message: 'No tables available for the selected date, time, and party size. Please choose a different slot.',
      });
    }

    // ── Create Reservation ────────────────────────────────
    const reservation = await prisma.reservation.create({
      data: {
        customerName: customerName.trim(),
        phone: phone.trim(),
        date,
        time,
        guests: guestCount,
        status: 'pending',
        tableId: availableTable.id,
      },
      include: { table: true },
    });

    return res.status(201).json({
      success: true,
      message: `Reservation confirmed! Table ${availableTable.tableNumber} has been reserved for you.`,
      reservation,
    });
  } catch (error) {
    console.error('Create reservation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create reservation. Please try again.',
    });
  }
}

/**
 * GET /api/reservations
 * Returns all reservations (admin only), with optional status filtering.
 */
async function getReservations(req, res) {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;

    const where = {};
    if (status) where.status = status;
    if (date) where.date = date;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reservations, total] = await Promise.all([
      prisma.reservation.findMany({
        where,
        include: { table: true },
        orderBy: [{ date: 'desc' }, { time: 'asc' }],
        skip,
        take: parseInt(limit),
      }),
      prisma.reservation.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      reservations,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error('Get reservations error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch reservations',
    });
  }
}

/**
 * PUT /api/reservations/:id
 * Updates reservation status (admin only).
 * Allowed status transitions: pending → confirmed | cancelled
 */
async function updateReservation(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['pending', 'confirmed', 'cancelled'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${allowedStatuses.join(', ')}`,
      });
    }

    // Check reservation exists
    const existing = await prisma.reservation.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found',
      });
    }

    const updated = await prisma.reservation.update({
      where: { id },
      data: { status },
      include: { table: true },
    });

    return res.status(200).json({
      success: true,
      message: `Reservation status updated to "${status}"`,
      reservation: updated,
    });
  } catch (error) {
    console.error('Update reservation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update reservation',
    });
  }
}

/**
 * DELETE /api/reservations/:id
 * Permanently deletes a reservation record (admin only).
 */
async function deleteReservation(req, res) {
  try {
    const { id } = req.params;

    const existing = await prisma.reservation.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found',
      });
    }

    await prisma.reservation.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Reservation deleted successfully',
    });
  } catch (error) {
    console.error('Delete reservation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete reservation',
    });
  }
}

module.exports = {
  createReservation,
  getReservations,
  updateReservation,
  deleteReservation,
};
