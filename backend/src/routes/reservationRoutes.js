/**
 * Reservation Routes
 * Public: POST (create reservation)
 * Protected: GET, PUT, DELETE (admin only)
 */

const express = require('express');
const router = express.Router();
const {
  createReservation,
  getReservations,
  updateReservation,
  deleteReservation,
} = require('../controllers/reservationController');
const { verifyToken } = require('../middleware/authMiddleware');

// POST /api/reservations — Public: submit a new reservation
router.post('/', createReservation);

// GET /api/reservations — Admin only: fetch all reservations with filters
router.get('/', verifyToken, getReservations);

// PUT /api/reservations/:id — Admin only: update reservation status
router.put('/:id', verifyToken, updateReservation);

// DELETE /api/reservations/:id — Admin only: delete a reservation
router.delete('/:id', verifyToken, deleteReservation);

module.exports = router;
