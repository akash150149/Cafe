/**
 * Navbar Component
 * Sticky navigation bar with logo, nav links, and primary CTA.
 * Becomes glassy/blurred on scroll.
 */

import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Navbar({ onOrderClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Add glassmorphism effect when user scrolls
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-max">
        <nav className="flex items-center justify-between px-6 py-4">
          {/* ── Logo ─────────────────────────────── */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #c8860a, #f0a830)' }}>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'serif' }}>🐉</span>
            </div>
            <div>
              <span
                className="text-xl font-bold tracking-wide"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-light)' }}
              >
                Silver-Dragon
              </span>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.1em' }}>
                CAFÉ & RESTAURANT
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav Links ─────────────────── */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 hover:text-amber-400 ${
                      isActive ? 'text-amber-400' : ''
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? 'var(--color-primary-light)' : 'var(--color-text)',
                  })}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA Buttons ───────────────── */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOrderClick}
              id="navbar-order-btn"
              className="btn-ghost text-sm px-4 py-2"
            >
              🛵 Order Online
            </button>
            <Link
              to="/reservation"
              id="navbar-reserve-btn"
              className="btn-primary text-sm px-5 py-2.5"
            >
              📅 Reserve Table
            </Link>
          </div>

          {/* ── Mobile Hamburger ──────────────────── */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            id="mobile-menu-toggle"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
              style={{ background: 'var(--color-primary)' }}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
              style={{ background: 'var(--color-primary)' }}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
              style={{ background: 'var(--color-primary)' }}
            />
          </button>
        </nav>

        {/* ── Mobile Menu Drawer ───────────────────── */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass border-t" style={{ borderColor: 'var(--color-border)' }}>
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `block text-base font-medium py-1 transition-colors ${
                        isActive ? '' : ''
                      }`
                    }
                    style={({ isActive }) => ({
                      color: isActive ? 'var(--color-primary-light)' : 'var(--color-text)',
                    })}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2 flex flex-col gap-2">
                <button onClick={onOrderClick} className="btn-secondary w-full justify-center">
                  🛵 Order Online
                </button>
                <Link to="/reservation" className="btn-primary w-full justify-center">
                  📅 Reserve Table
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
