/**
 * ReservationForm Component
 * Controlled form for booking a table. Validates input client-side
 * and submits to the backend POST /api/reservations endpoint.
 */

import { useState } from 'react';
import api from '../api/axios';

// Available time slots for reservation (every 30 minutes, 7 AM – 10 PM)
const TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
  '22:00',
];

const INITIAL_FORM = {
  customerName: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
};

export default function ReservationForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Get today's date in YYYY-MM-DD format for min date restriction
  const today = new Date().toISOString().split('T')[0];

  // Get max date (90 days from today)
  const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  /**
   * Client-side validation before submitting to API
   */
  function validateForm() {
    const newErrors = {};

    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      newErrors.customerName = 'Name must be at least 2 characters';
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time slot';
    }

    const guests = parseInt(formData.guests, 10);
    if (!formData.guests || isNaN(guests) || guests < 1 || guests > 20) {
      newErrors.guests = 'Number of guests must be between 1 and 20';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  /**
   * Updates form field and clears associated error on change
   */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  /**
   * Submits reservation to the backend API
   */
  async function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const response = await api.post('/api/reservations', {
        ...formData,
        guests: parseInt(formData.guests, 10),
      });

      setSuccessMessage(response.data.message);
      setFormData(INITIAL_FORM); // Reset form on success
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      {/* ── Success Message ────────────────────────── */}
      {successMessage && (
        <div
          className="p-4 rounded-xl text-sm font-medium"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80' }}
          role="alert"
        >
          ✅ {successMessage}
        </div>
      )}

      {/* ── Error Message ──────────────────────────── */}
      {errorMessage && (
        <div
          className="p-4 rounded-xl text-sm font-medium"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}
          role="alert"
        >
          ❌ {errorMessage}
        </div>
      )}

      {/* ── Name & Phone Row ───────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="form-group">
          <label htmlFor="reservation-name" className="form-label">Full Name *</label>
          <input
            id="reservation-name"
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="John Doe"
            className="form-input"
            autoComplete="name"
          />
          {errors.customerName && (
            <p className="text-xs mt-1" style={{ color: '#f87171' }}>{errors.customerName}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="reservation-phone" className="form-label">Mobile Number *</label>
          <input
            id="reservation-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="form-input"
            maxLength={10}
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="text-xs mt-1" style={{ color: '#f87171' }}>{errors.phone}</p>
          )}
        </div>
      </div>

      {/* ── Date & Time Row ────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="form-group">
          <label htmlFor="reservation-date" className="form-label">Date *</label>
          <input
            id="reservation-date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            max={maxDate}
            className="form-input"
          />
          {errors.date && (
            <p className="text-xs mt-1" style={{ color: '#f87171' }}>{errors.date}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="reservation-time" className="form-label">Time Slot *</label>
          <select
            id="reservation-time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="form-input"
          >
            <option value="">Select a time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="text-xs mt-1" style={{ color: '#f87171' }}>{errors.time}</p>
          )}
        </div>
      </div>

      {/* ── Guests ─────────────────────────────────── */}
      <div className="form-group">
        <label htmlFor="reservation-guests" className="form-label">Number of Guests *</label>
        <input
          id="reservation-guests"
          type="number"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          placeholder="e.g. 4"
          min={1}
          max={20}
          className="form-input"
        />
        {errors.guests && (
          <p className="text-xs mt-1" style={{ color: '#f87171' }}>{errors.guests}</p>
        )}
      </div>

      {/* ── Submit Button ──────────────────────────── */}
      <button
        type="submit"
        id="reservation-submit-btn"
        disabled={isLoading}
        className="btn-primary w-full justify-center py-4 text-base"
        style={{ opacity: isLoading ? 0.7 : 1 }}
      >
        {isLoading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Checking Availability...
          </>
        ) : (
          '📅 Confirm Reservation'
        )}
      </button>

      <p className="text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
        We'll confirm your table via WhatsApp or phone call.
      </p>
    </form>
  );
}
