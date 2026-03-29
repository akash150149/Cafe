/**
 * OrderModal Component
 * Slide-up modal prompting users to order via Swiggy or Zomato.
 * Uses platform redirect links (configurable when listing is set up).
 */

import { useEffect } from 'react';

// Platform redirect URLs — update these with actual restaurant listing URLs
const ORDER_PLATFORMS = [
  {
    id: 'swiggy',
    name: 'Swiggy',
    icon: '🛵',
    color: '#FC8019',
    bgColor: 'rgba(252, 128, 25, 0.1)',
    borderColor: 'rgba(252, 128, 25, 0.3)',
    url: '#', // TODO: Replace with actual Swiggy restaurant URL
    tagline: 'Fast delivery at your door',
  },
  {
    id: 'zomato',
    name: 'Zomato',
    icon: '🍽️',
    color: '#E23744',
    bgColor: 'rgba(226, 55, 68, 0.1)',
    borderColor: 'rgba(226, 55, 68, 0.3)',
    url: '#', // TODO: Replace with actual Zomato restaurant URL
    tagline: 'Track your order live',
  },
];

export default function OrderModal({ isOpen, onClose }) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!isOpen) return null;

  const handlePlatformClick = (url, name) => {
    if (url === '#') {
      alert(`Our ${name} listing is coming soon! Stay tuned.`);
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <>
      {/* ── Backdrop ──────────────────────────────── */}
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      >
        {/* ── Modal Panel ───────────────────────────── */}
        <div
          className="w-full max-w-md rounded-2xl p-6 sm:p-8"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            animation: 'fadeInUp 0.3s ease',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}>
                Order Online
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Choose your favourite platform
              </p>
            </div>
            <button
              onClick={onClose}
              id="order-modal-close"
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)' }}
              aria-label="Close order modal"
            >
              ✕
            </button>
          </div>

          {/* ── Platform Buttons ──────────────────── */}
          <div className="flex flex-col gap-3">
            {ORDER_PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                id={`order-via-${platform.id}`}
                onClick={() => handlePlatformClick(platform.url, platform.name)}
                className="flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 hover:scale-[1.02] text-left w-full"
                style={{
                  background: platform.bgColor,
                  borderColor: platform.borderColor,
                }}
              >
                <span className="text-3xl">{platform.icon}</span>
                <div className="flex-1">
                  <p className="font-bold" style={{ color: platform.color }}>
                    {platform.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {platform.tagline}
                  </p>
                </div>
                <span style={{ color: platform.color, fontSize: '1.25rem' }}>→</span>
              </button>
            ))}
          </div>

          {/* Footer note */}
          <p className="text-center text-xs mt-5" style={{ color: 'var(--color-text-muted)' }}>
            You'll be redirected to a third-party platform
          </p>
        </div>
      </div>
    </>
  );
}
