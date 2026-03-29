/**
 * About Page
 * Restaurant story, values, and team highlights.
 */

const VALUES = [
  { icon: '❤️', title: 'Made with Love', desc: 'Every dish is crafted with care, using the finest local ingredients.' },
  { icon: '🌿', title: 'Fresh & Seasonal', desc: 'We source produce fresh daily. No preservatives, no compromise.' },
  { icon: '🤝', title: 'Community First', desc: 'Supporting local farmers and artisans since the very beginning.' },
  { icon: '✨', title: 'Consistent Quality', desc: 'Same great taste, whether it\'s your first or hundredth visit.' },
];

export default function About() {
  return (
    <div className="page-enter" style={{ paddingTop: '5rem' }}>

      {/* ── Hero Banner ──────────────────────────────── */}
      <div
        className="py-20 px-6 text-center"
        style={{
          background: `
            linear-gradient(180deg, var(--color-bg) 0%, var(--color-surface) 100%),
            radial-gradient(ellipse at center, rgba(200,134,10,0.1) 0%, transparent 70%)
          `,
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <p className="section-subtitle">Our Story</p>
        <h1 className="section-title">About Silver-Dragon</h1>
        <div className="gold-divider mx-auto" />
      </div>

      {/* ── Story Section ─────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <p className="section-subtitle">How It Began</p>
              <h2 className="text-3xl mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}>
                A Roadside Dream, <br />
                <span style={{ color: 'var(--color-primary-light)' }}>Born in 2010</span>
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                <p>
                  Silver-Dragon Café started as a small roadside stall with a simple vision —
                  to serve honest, delicious food to every traveller passing by. What began with
                  a handful of tables and a charcoal stove has grown into a beloved pit-stop
                  for thousands of commuters and families.
                </p>
                <p>
                  Our founder, driven by a deep love for food and community, wanted every guest
                  to feel the warmth of home. Over the years, we've expanded our menu, upgraded
                  our space, but never lost our soul.
                </p>
                <p>
                  Today, Silver-Dragon is more than a café — it's where highway journeys pause,
                  where families reconnect over meals, and where every cup of chai carries
                  fifteen years of tradition.
                </p>
              </div>
            </div>

            {/* Visual card */}
            <div
              className="rounded-2xl p-10 text-center"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
            >
              <div className="text-8xl mb-6">🐉</div>
              <h3
                className="text-2xl mb-2"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-light)' }}
              >
                Silver-Dragon Café
              </h3>
              <p style={{ color: 'var(--color-text-muted)' }}>Est. 2010 · Roadside Heritage</p>
              <div className="gold-divider mx-auto my-6" />
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '15+', label: 'Years' },
                  { value: '50K+', label: 'Guests Served' },
                  { value: '20+', label: 'Menu Items' },
                  { value: '10', label: 'Tables' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-2xl font-bold" style={{ color: 'var(--color-primary-light)', fontFamily: 'var(--font-heading)' }}>
                      {value}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values Section ────────────────────────────── */}
      <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
        <div className="container-max">
          <div className="text-center mb-12">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title} className="card p-6 text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  {title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hours Section ─────────────────────────────── */}
      <section className="section-padding">
        <div className="container-max max-w-xl mx-auto text-center">
          <p className="section-subtitle">Plan Your Visit</p>
          <h2 className="section-title mb-8">Opening Hours</h2>
          <div className="card overflow-hidden">
            {[
              { day: 'Monday – Friday', hours: '7:00 AM – 11:00 PM' },
              { day: 'Saturday', hours: '6:00 AM – 11:30 PM' },
              { day: 'Sunday', hours: '7:00 AM – 10:00 PM' },
              { day: 'Public Holidays', hours: '8:00 AM – 10:00 PM' },
            ].map(({ day, hours }, idx) => (
              <div
                key={day}
                className="flex justify-between items-center px-6 py-4"
                style={{
                  borderBottom: idx < 3 ? '1px solid var(--color-border)' : 'none',
                }}
              >
                <span className="font-medium" style={{ color: 'var(--color-text)' }}>{day}</span>
                <span style={{ color: 'var(--color-primary-light)' }}>{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
