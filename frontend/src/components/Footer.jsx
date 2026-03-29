/**
 * Footer Component
 * Contains brand info, quick links, contact details, and copyright.
 */

import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: '#0a0400', borderTop: '1px solid var(--color-border)' }}>
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ── Brand Column ──────────────────────── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #c8860a, #f0a830)' }}>
                <span className="text-white text-lg">🐉</span>
              </div>
              <div>
                <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-light)' }}>
                  Silver-Dragon
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.1em' }}>
                  CAFÉ & RESTAURANT
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              A roadside sanctuary of flavour. From morning brews to hearty meals, we craft every dish with heart and tradition.
            </p>
          </div>

          {/* ── Quick Links ───────────────────────── */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: 'var(--color-primary)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Menu' },
                { to: '/about', label: 'About Us' },
                { to: '/reservation', label: 'Reserve a Table' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm transition-colors hover:text-amber-400"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact Info ──────────────────────── */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: 'var(--color-primary)' }}>
              Visit Us
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              <li className="flex gap-2">
                <span>📍</span>
                <span>Silver-Dragon Café, NH-48, Beside Highway Petrol Pump, India</span>
              </li>
              <li className="flex gap-2">
                <span>📞</span>
                <a href="tel:+919999999999" className="hover:text-amber-400 transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex gap-2">
                <span>🕐</span>
                <span>Mon–Sun: 7:00 AM – 11:00 PM</span>
              </li>
              <li className="flex gap-2">
                <span>✉️</span>
                <a href="mailto:hello@silverdragon.cafe" className="hover:text-amber-400 transition-colors">
                  hello@silverdragon.cafe
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ── Bottom Bar ──────────────────────────── */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
        >
          <p>© {currentYear} Silver-Dragon Café. All rights reserved.</p>
          <Link
            to="/admin/login"
            className="hover:text-amber-400 transition-colors"
            style={{ color: 'var(--color-border)' }}
          >
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
