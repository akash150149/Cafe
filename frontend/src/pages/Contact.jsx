/**
 * Contact Page
 * Address, phone, hours, and embedded Google Maps.
 */

export default function Contact() {
  return (
    <div className="page-enter" style={{ paddingTop: '5rem' }}>

      {/* ── Page Header ──────────────────────────────── */}
      <div
        className="py-20 px-6 text-center"
        style={{
          background: 'linear-gradient(180deg, var(--color-bg) 0%, var(--color-surface) 100%)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <p className="section-subtitle">Find Us</p>
        <h1 className="section-title">Contact & Location</h1>
        <div className="gold-divider mx-auto" />
      </div>

      <div className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* ── Contact Details ─────────────────────── */}
            <div className="space-y-6">
              <div>
                <p className="section-subtitle">Get in Touch</p>
                <h2
                  className="text-2xl mb-2"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  We'd Love to Hear From You
                </h2>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Whether it's a reservation query, feedback, or just a hello — reach out to us any time.
                </p>
              </div>

              {/* Info Cards */}
              {[
                {
                  icon: '📍',
                  title: 'Address',
                  lines: ['Silver-Dragon Café', 'NH-48, Beside Highway Petrol Pump', 'India'],
                },
                {
                  icon: '📞',
                  title: 'Phone',
                  lines: ['+91 99999 99999'],
                  link: 'tel:+919999999999',
                },
                {
                  icon: '✉️',
                  title: 'Email',
                  lines: ['hello@silverdragon.cafe'],
                  link: 'mailto:hello@silverdragon.cafe',
                },
                {
                  icon: '🕐',
                  title: 'Hours',
                  lines: ['Mon–Fri: 7:00 AM – 11:00 PM', 'Sat: 6:00 AM – 11:30 PM', 'Sun: 7:00 AM – 10:00 PM'],
                },
              ].map(({ icon, title, lines, link }) => (
                <div
                  key={title}
                  className="card p-5 flex gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: 'rgba(200,134,10,0.1)', border: '1px solid rgba(200,134,10,0.2)' }}
                  >
                    {icon}
                  </div>
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: 'var(--color-primary-light)' }}
                    >
                      {title}
                    </h3>
                    {lines.map((line, i) =>
                      link ? (
                        <a key={i} href={link} className="block text-sm hover:text-amber-400 transition-colors"
                          style={{ color: 'var(--color-text-muted)' }}>
                          {line}
                        </a>
                      ) : (
                        <p key={i} className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{line}</p>
                      )
                    )}
                  </div>
                </div>
              ))}

              {/* Call to action */}
              <a
                href="tel:+919999999999"
                id="contact-call-btn"
                className="btn-primary w-full justify-center py-4 text-base"
              >
                📞 Call Now to Reserve
              </a>
            </div>

            {/* ── Google Maps Embed ──────────────────── */}
            <div className="flex flex-col gap-4">
              <div
                className="rounded-2xl overflow-hidden flex-1"
                style={{
                  border: '1px solid var(--color-border)',
                  minHeight: '400px',
                }}
              >
                <iframe
                  id="google-map-embed"
                  title="Silver-Dragon Café Location"
                  src="https://maps.google.com/maps?q=11.0168,76.9558&z=15&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px', display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Directions link */}
              <a
                href="https://maps.app.goo.gl/2k1YCT6U1gS5PUUh9"
                target="_blank"
                rel="noopener noreferrer"
                id="get-directions-btn"
                className="btn-secondary w-full justify-center"
              >
                🗺️ Get Directions on Google Maps
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
