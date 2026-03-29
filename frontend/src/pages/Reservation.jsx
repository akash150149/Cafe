/**
 * Reservation Page
 * Full-page reservation form with instructions and policy note.
 */

import ReservationForm from '../components/ReservationForm';

export default function Reservation() {
  return (
    <div className="page-enter" style={{ paddingTop: '5rem' }}>

      {/* ── Page Header ──────────────────────────────── */}
      <div
        className="py-20 px-6 text-center"
        style={{
          background: `
            linear-gradient(180deg, var(--color-bg) 0%, var(--color-surface) 100%),
            radial-gradient(ellipse at center, rgba(200,134,10,0.08) 0%, transparent 60%)
          `,
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <p className="section-subtitle">Book Your Spot</p>
        <h1 className="section-title">Reserve a Table</h1>
        <div className="gold-divider mx-auto mb-4" />
        <p className="max-w-md mx-auto" style={{ color: 'var(--color-text-muted)' }}>
          Reserve your table at Silver-Dragon Café. We'll confirm your booking via phone or WhatsApp.
        </p>
      </div>

      <div className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* ── Info Sidebar ─────────────────────────── */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2
                  className="text-2xl mb-3"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  How It Works
                </h2>
                <div className="gold-divider mb-6" />
              </div>

              {/* Steps */}
              {[
                { step: '01', title: 'Fill the Form', desc: 'Enter your name, phone, preferred date, time, and party size.' },
                { step: '02', title: 'System Checks', desc: 'We automatically find the best available table for your party.' },
                { step: '03', title: 'Confirmation', desc: 'You\'ll get a confirmation via phone or WhatsApp within minutes.' },
                { step: '04', title: 'Arrive & Enjoy', desc: 'Show up at your reserved time and enjoy the Silver-Dragon experience.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #c8860a, #f0a830)',
                      color: '#fff',
                    }}
                  >
                    {step}
                  </div>
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
                  </div>
                </div>
              ))}

              {/* Policy Note */}
              <div
                className="p-4 rounded-xl text-sm"
                style={{
                  background: 'rgba(200,134,10,0.06)',
                  border: '1px solid rgba(200,134,10,0.2)',
                  color: 'var(--color-text-muted)',
                }}
              >
                <p className="font-semibold mb-1" style={{ color: 'var(--color-primary)' }}>📋 Reservation Policy</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Reservations accepted up to 90 days in advance</li>
                  <li>Table held for 15 minutes after reserved time</li>
                  <li>For parties over 10, please call us directly</li>
                  <li>Cancellations: please notify us at least 2 hours prior</li>
                </ul>
              </div>
            </div>

            {/* ── Reservation Form ─────────────────────── */}
            <div className="lg:col-span-3">
              <div
                className="card p-8"
                style={{ border: '1px solid rgba(200,134,10,0.2)' }}
              >
                <h2
                  className="text-xl font-semibold mb-6"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  Complete Your Booking
                </h2>
                <ReservationForm />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
