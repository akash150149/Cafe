/**
 * Home Page
 * Landing page with hero section, features, CTA trio, and testimonials.
 */

import { Link } from 'react-router-dom';

// Feature highlights for the café
const FEATURES = [
  { icon: '☕', title: 'Specialty Brews', desc: 'Hand-crafted coffees, teas, and cold-brews made fresh every morning.' },
  { icon: '🍳', title: 'Hearty Meals', desc: 'From sunrise breakfasts to satisfying dinner platters — made with love.' },
  { icon: '📅', title: 'Easy Reservations', desc: 'Book your table in seconds. No calls, no waiting — pure convenience.' },
  { icon: '🛵', title: 'Home Delivery', desc: 'Order via Swiggy or Zomato and get fresh food at your doorstep.' },
];

// Testimonials
const TESTIMONIALS = [
  { name: 'Priya S.', text: 'The Dragon Burger is absolutely divine! Best café on the highway by far.', stars: 5 },
  { name: 'Rahul M.', text: 'Booking a table was seamless. The ambiance is warm and the food is fantastic.', stars: 5 },
  { name: 'Anita K.', text: 'Perfect pit-stop for road trips. The cold brew and avocado toast are a must-try!', stars: 5 },
];

export default function Home({ onOrderClick }) {
  return (
    <div className="page-enter">

      {/* ═══════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center text-center px-6"
        style={{
          background: `
            linear-gradient(to bottom, rgba(13,6,2,0.7) 0%, rgba(13,6,2,0.5) 50%, rgba(13,6,2,0.95) 100%),
            radial-gradient(ellipse at 20% 50%, rgba(200,134,10,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(200,134,10,0.1) 0%, transparent 50%)
          `,
          minHeight: '100vh',
        }}
      >
        {/* Decorative background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8860a' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Eyebrow tag */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
            style={{ background: 'rgba(200,134,10,0.15)', border: '1px solid rgba(200,134,10,0.3)', color: 'var(--color-primary-light)' }}
          >
            🐉 Roadside Heaven Since 2010
          </div>

          {/* Main heading */}
          <h1
            className="mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--color-text)' }}
          >
            Where Every Meal <br />
            <span style={{ color: 'var(--color-primary-light)' }}>Tells a Story</span>
          </h1>

          {/* Subheading */}
          <p
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Silver-Dragon Café — a warm roadside sanctuary serving handcrafted coffees,
            hearty meals, and unforgettable experiences since 2010.
          </p>

          {/* ── CTA Trio ────────────────────────────── */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/reservation" id="hero-reserve-btn" className="btn-primary text-base px-8 py-4">
              📅 Reserve a Table
            </Link>
            <button onClick={onOrderClick} id="hero-order-btn" className="btn-secondary text-base px-8 py-4">
              🛵 Order Online
            </button>
            <a href="tel:+919999999999" id="hero-call-btn" className="btn-ghost text-base px-8 py-4">
              📞 Call Now
            </a>
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-8 mt-16">
            {[
              { value: '15+', label: 'Years of Service' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '10', label: 'Tables Available' },
              { value: '4.8★', label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold" style={{ color: 'var(--color-primary-light)', fontFamily: 'var(--font-heading)' }}>
                  {value}
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.1em' }}>SCROLL</span>
          <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, var(--color-primary), transparent)' }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURES SECTION
      ═══════════════════════════════════════════════ */}
      <section id="features" className="section-padding" style={{ background: 'var(--color-surface)' }}>
        <div className="container-max">
          <div className="text-center mb-12">
            <p className="section-subtitle">Why Choose Us</p>
            <h2 className="section-title">The Silver-Dragon Experience</h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="card p-6 text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                  style={{ background: 'rgba(200,134,10,0.1)', border: '1px solid rgba(200,134,10,0.2)' }}
                >
                  {icon}
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ORDER ONLINE SECTION
      ═══════════════════════════════════════════════ */}
      <section id="order-online" className="section-padding">
        <div className="container-max">
          <div
            className="rounded-2xl p-10 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(200,134,10,0.08) 0%, rgba(200,134,10,0.02) 100%)',
              border: '1px solid rgba(200,134,10,0.2)',
            }}
          >
            <p className="section-subtitle">Can't Make It?</p>
            <h2 className="section-title mb-4">Order From Home</h2>
            <p className="mb-8 max-w-xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
              Enjoy Silver-Dragon's flavours from the comfort of your home.
              Order through your favourite delivery platform.
            </p>
            <button onClick={onOrderClick} id="section-order-btn" className="btn-primary text-base px-10 py-4">
              🛵 Order via Swiggy / Zomato
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          RESERVATION CTA SECTION
      ═══════════════════════════════════════════════ */}
      <section
        id="reservation-cta"
        className="section-padding"
        style={{ background: 'var(--color-surface)' }}
      >
        <div className="container-max text-center">
          <p className="section-subtitle">Dine With Us</p>
          <h2 className="section-title mb-4">Reserve Your Table</h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="mb-8 max-w-xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
            Enjoy a warm, unhurried meal in our cozy café. Reserve your favourite spot
            in seconds — we'll take care of the rest.
          </p>
          <Link to="/reservation" id="section-reserve-btn" className="btn-primary text-base px-10 py-4">
            📅 Book a Table Now
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════ */}
      <section id="testimonials" className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <p className="section-subtitle">Guest Reviews</p>
            <h2 className="section-title">What Our Guests Say</h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, text, stars }) => (
              <div key={name} className="card p-6">
                <div className="flex mb-3">
                  {Array.from({ length: stars }).map((_, i) => (
                    <span key={i} style={{ color: 'var(--color-primary)' }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
                  "{text}"
                </p>
                <p className="font-semibold text-sm" style={{ color: 'var(--color-primary-light)' }}>
                  — {name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
