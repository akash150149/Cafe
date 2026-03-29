/**
 * Admin Dashboard Page
 * Displays all reservations with status filters, update and delete actions.
 * Protected route — requires valid JWT token.
 */

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

const STATUS_FILTERS = ['all', 'pending', 'confirmed', 'cancelled'];

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [reservations, setReservations] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [activeFilter, setActiveFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // ID of reservation being updated
  const [error, setError] = useState('');

  /**
   * Fetches reservations from the API with optional status filter.
   */
  const fetchReservations = useCallback(async (status = 'all', page = 1) => {
    setIsLoading(true);
    setError('');
    try {
      const params = { page, limit: 20 };
      if (status !== 'all') params.status = status;

      const response = await api.get('/api/reservations', { params });
      setReservations(response.data.reservations);
      setPagination(response.data.pagination);
    } catch (err) {
      setError('Failed to load reservations. Please try again.');
      console.error('Fetch reservations error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load and filter changes
  useEffect(() => {
    fetchReservations(activeFilter);
  }, [activeFilter, fetchReservations]);

  /**
   * Updates reservation status via API.
   */
  async function handleStatusUpdate(id, newStatus) {
    setActionLoading(id);
    try {
      await api.put(`/api/reservations/${id}`, { status: newStatus });
      // Refresh the list after update
      fetchReservations(activeFilter);
    } catch (err) {
      alert('Failed to update status. Please try again.');
    } finally {
      setActionLoading(null);
    }
  }

  /**
   * Deletes a reservation after confirmation.
   */
  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this reservation? This cannot be undone.')) return;

    setActionLoading(id);
    try {
      await api.delete(`/api/reservations/${id}`);
      fetchReservations(activeFilter);
    } catch (err) {
      alert('Failed to delete reservation. Please try again.');
    } finally {
      setActionLoading(null);
    }
  }

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  // Status badge styling
  const statusConfig = {
    pending: { label: 'Pending', class: 'badge-pending' },
    confirmed: { label: 'Confirmed', class: 'badge-confirmed' },
    cancelled: { label: 'Cancelled', class: 'badge-cancelled' },
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: 'var(--color-bg)', paddingTop: '2rem' }}
    >
      {/* ── Dashboard Header ──────────────────────────── */}
      <header
        className="sticky top-0 z-40 px-6 py-4 glass"
        style={{ borderBottom: '1px solid var(--color-border)' }}
      >
        <div className="container-max flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #c8860a, #f0a830)' }}
            >
              <span className="text-white text-base">🐉</span>
            </div>
            <div>
              <h1 className="font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)', fontSize: '1.1rem' }}>
                Admin Dashboard
              </h1>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Silver-Dragon Café</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm hidden sm:block" style={{ color: 'var(--color-text-muted)' }}>
              {admin?.email}
            </span>
            <button
              onClick={handleLogout}
              id="admin-logout-btn"
              className="btn-ghost text-sm px-4 py-2"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="container-max px-6 py-8">

        {/* ── Stats Summary ─────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Bookings', value: pagination.total, icon: '📅' },
            { label: 'Shown Now', value: reservations.length, icon: '📋' },
            { label: 'Active Filter', value: activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1), icon: '🔍' },
            { label: 'Pages', value: pagination.pages, icon: '📄' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="card p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
                  <p className="font-bold text-lg" style={{ color: 'var(--color-primary-light)' }}>{value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Filter Tabs ───────────────────────────────── */}
        <div className="flex flex-wrap gap-3 mb-6">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              id={`filter-${status}`}
              onClick={() => setActiveFilter(status)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 capitalize"
              style={{
                background: activeFilter === status
                  ? 'linear-gradient(135deg, #c8860a, #f0a830)'
                  : 'var(--color-surface)',
                color: activeFilter === status ? '#fff' : 'var(--color-text-muted)',
                border: activeFilter === status
                  ? '1px solid transparent'
                  : '1px solid var(--color-border)',
              }}
            >
              {status}
            </button>
          ))}

          {/* Refresh button */}
          <button
            onClick={() => fetchReservations(activeFilter)}
            id="refresh-btn"
            className="ml-auto btn-ghost text-sm px-4 py-1.5"
          >
            🔄 Refresh
          </button>
        </div>

        {/* ── Error State ───────────────────────────────── */}
        {error && (
          <div
            className="p-4 rounded-xl mb-6 text-sm"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}
          >
            ❌ {error}
          </div>
        )}

        {/* ── Loading State ─────────────────────────────── */}
        {isLoading ? (
          <div className="text-center py-20">
            <div
              className="w-10 h-10 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4"
              style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
            />
            <p style={{ color: 'var(--color-text-muted)' }}>Loading reservations...</p>
          </div>
        ) : reservations.length === 0 ? (
          /* ── Empty State ──────────────────────────────── */
          <div className="text-center py-20 card">
            <p className="text-5xl mb-4">📭</p>
            <p className="font-semibold mb-2" style={{ color: 'var(--color-text)' }}>No reservations found</p>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              {activeFilter !== 'all' ? `No ${activeFilter} reservations at this time.` : 'Bookings will appear here once customers start reserving.'}
            </p>
          </div>
        ) : (
          /* ── Reservations Table ────────────────────────── */
          <div className="card overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface-2)' }}>
                    {['Customer', 'Phone', 'Date', 'Time', 'Guests', 'Table', 'Status', 'Actions'].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((res, idx) => (
                    <tr
                      key={res.id}
                      style={{
                        borderBottom: idx < reservations.length - 1 ? '1px solid var(--color-border)' : 'none',
                        opacity: actionLoading === res.id ? 0.5 : 1,
                        transition: 'opacity 0.2s',
                      }}
                    >
                      <td className="px-4 py-3 font-medium" style={{ color: 'var(--color-text)' }}>
                        {res.customerName}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>
                        <a href={`tel:${res.phone}`} className="hover:text-amber-400 transition-colors">
                          {res.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>{res.date}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>{res.time}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>{res.guests}</td>
                      <td className="px-4 py-3" style={{ color: 'var(--color-text-muted)' }}>
                        {res.table ? `T${res.table.tableNumber}` : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${statusConfig[res.status]?.class}`}>
                          {statusConfig[res.status]?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {res.status !== 'confirmed' && (
                            <button
                              onClick={() => handleStatusUpdate(res.id, 'confirmed')}
                              disabled={actionLoading === res.id}
                              className="text-xs px-2 py-1 rounded-lg font-medium transition-colors"
                              style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.3)' }}
                            >
                              ✓ Confirm
                            </button>
                          )}
                          {res.status !== 'cancelled' && (
                            <button
                              onClick={() => handleStatusUpdate(res.id, 'cancelled')}
                              disabled={actionLoading === res.id}
                              className="text-xs px-2 py-1 rounded-lg font-medium transition-colors"
                              style={{ background: 'rgba(234,179,8,0.1)', color: '#fbbf24', border: '1px solid rgba(234,179,8,0.3)' }}
                            >
                              ✕ Cancel
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(res.id)}
                            disabled={actionLoading === res.id}
                            className="text-xs px-2 py-1 rounded-lg font-medium transition-colors"
                            style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {reservations.map((res) => (
                <div key={res.id} className="p-4 space-y-3" style={{ opacity: actionLoading === res.id ? 0.5 : 1 }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold" style={{ color: 'var(--color-text)' }}>{res.customerName}</p>
                      <a href={`tel:${res.phone}`} className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{res.phone}</a>
                    </div>
                    <span className={`badge ${statusConfig[res.status]?.class}`}>
                      {statusConfig[res.status]?.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <span>📅 {res.date}</span>
                    <span>🕐 {res.time}</span>
                    <span>👥 {res.guests} guests</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {res.status !== 'confirmed' && (
                      <button onClick={() => handleStatusUpdate(res.id, 'confirmed')} className="text-xs px-3 py-1 rounded-lg"
                        style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.3)' }}>
                        ✓ Confirm
                      </button>
                    )}
                    {res.status !== 'cancelled' && (
                      <button onClick={() => handleStatusUpdate(res.id, 'cancelled')} className="text-xs px-3 py-1 rounded-lg"
                        style={{ background: 'rgba(234,179,8,0.1)', color: '#fbbf24', border: '1px solid rgba(234,179,8,0.3)' }}>
                        ✕ Cancel
                      </button>
                    )}
                    <button onClick={() => handleDelete(res.id)} className="text-xs px-3 py-1 rounded-lg"
                      style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
