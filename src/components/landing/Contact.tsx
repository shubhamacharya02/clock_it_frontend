import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6" style={{ background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          <div>
            <p className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              Get in touch
            </p>
            <h2
              className="leading-tight mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                fontWeight: 700,
                color: 'var(--foreground)',
                letterSpacing: '-0.02em',
              }}
            >
              Questions? We'd love to hear from you.
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed mb-8" style={{ color: 'var(--muted-foreground)' }}>
              Whether you want to partner, list your products, or tell us how your recipe turned out — drop us a message.
            </p>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Email', value: 'hello@clockit.com' },
                { label: 'Phone', value: '+91 98765 43210' },
                { label: 'Hours', value: 'Mon–Sat, 9am–7pm IST' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
                  <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--foreground)' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            {submitted ? (
              <div
                className="rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center gap-4"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <div className="text-4xl">⚡</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--foreground)' }}>
                  Message sent
                </h3>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--muted-foreground)' }}>
                  We'll get back to you within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                {[
                  { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { id: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id} className="flex flex-col gap-1.5">
                    <label className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                      {label}
                    </label>
                    <input
                      type={type}
                      required
                      placeholder={placeholder}
                      value={form[id as 'name' | 'email']}
                      onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))}
                      className="px-4 py-3 rounded-lg text-sm outline-none transition-colors duration-200"
                      style={{
                        background: 'var(--secondary)',
                        border: '1px solid var(--border)',
                        color: 'var(--foreground)',
                        fontFamily: 'var(--font-body)',
                      }}
                      onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                      onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us what's on your mind..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="px-4 py-3 rounded-lg text-sm outline-none transition-colors duration-200 resize-none"
                    style={{
                      background: 'var(--secondary)',
                      border: '1px solid var(--border)',
                      color: 'var(--foreground)',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 mt-1"
                  style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  onMouseOver={e => (e.currentTarget.style.background = 'var(--accent)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'var(--primary)')}
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-5xl mx-auto mt-16 sm:mt-20 pt-8 flex items-center justify-between flex-wrap gap-4" style={{ borderTop: '1px solid var(--border)' }}>
        <img src="/logo.png" alt="Clock It" className="h-7 object-contain" />
        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
          © 2026 Clock It. All rights reserved.
        </p>
      </div>
    </section>
  );
}
