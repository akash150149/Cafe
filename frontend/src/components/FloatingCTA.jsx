/**
 * FloatingCTA Component
 * Mobile-only sticky bottom bar with three primary action buttons:
 * Reserve a Table, Order Online, and Call Now.
 * Only visible on screens narrower than 768px.
 */

import { Link } from 'react-router-dom';

export default function FloatingCTA({ onOrderClick }) {
  return (
    <div className="floating-cta" role="navigation" aria-label="Quick actions">
      {/* Reserve a Table */}
      <Link
        to="/reservation"
        id="floating-reserve-btn"
        className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-all duration-200"
        style={{ background: 'linear-gradient(135deg, #c8860a, #f0a830)' }}
      >
        <span className="text-xl">📅</span>
        <span className="text-xs font-semibold text-white">Reserve</span>
      </Link>

      {/* Order Online */}
      <button
        onClick={onOrderClick}
        id="floating-order-btn"
        className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl border transition-all duration-200"
        style={{
          background: 'var(--color-surface-2)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <span className="text-xl">🛵</span>
        <span className="text-xs font-semibold">Order</span>
      </button>

      {/* Call Now */}
      <a
        href="tel:+919999999999"
        id="floating-call-btn"
        className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl border transition-all duration-200"
        style={{
          background: 'var(--color-surface-2)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <span className="text-xl">📞</span>
        <span className="text-xs font-semibold">Call</span>
      </a>
    </div>
  );
}
