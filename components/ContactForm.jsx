'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const isValid = form.name.trim() && form.email.trim() && form.message.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSending(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
    setError('');
  };

  const inputStyle = {
    width: '100%', padding: '14px 18px', fontSize: '0.9rem',
    border: '1px solid var(--border)', borderRadius: '10px',
    background: 'var(--bg-card)', color: 'var(--text-primary)',
    fontFamily: 'inherit', outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };
  const labelStyle = {
    fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)',
    display: 'block', marginBottom: '8px',
  };

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>
        {/* Contact Form */}
        <div>
          <p style={{ marginBottom: '28px' }}>
            Have feedback, suggestions, feature requests, or found an issue with one of our tools? We would love to hear from you. Toolmint is constantly evolving, and user feedback plays a huge role in improving the platform and building better tools for everyone.
          </p>

          {submitted ? (
            <div style={{
              padding: '48px 32px', textAlign: 'center',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '16px',
              animation: 'fadeInUp 0.4s ease',
            }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '14px',
                background: 'rgba(34,197,94,0.12)', color: '#22c55e',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                Message Sent!
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                Thank you for reaching out. We&apos;ll review your message and get back to you shortly.
              </p>
              <button
                onClick={handleReset}
                style={{
                  padding: '10px 24px', fontSize: '0.85rem', fontWeight: 600,
                  color: 'var(--accent)', background: 'var(--accent-light)',
                  border: 'none', borderRadius: '8px', cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {error && (
                <div style={{
                  padding: '14px 18px', fontSize: '0.85rem',
                  background: 'rgba(239,68,68,0.08)', color: '#ef4444',
                  border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  {error}
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}>Name *</label>
                  <input
                    style={inputStyle}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    style={inputStyle}
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Subject</label>
                <input
                  style={inputStyle}
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={(e) => update('subject', e.target.value)}
                />
              </div>
              <div>
                <label style={labelStyle}>Message *</label>
                <textarea
                  style={{ ...inputStyle, minHeight: '160px', resize: 'vertical', lineHeight: 1.6 }}
                  placeholder="Tell us what's on your mind..."
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  required
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={!isValid || sending}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '10px',
                    padding: '14px 32px', fontSize: '0.92rem', fontWeight: 600,
                    color: '#fff', background: 'var(--accent)',
                    border: 'none', borderRadius: '10px', cursor: 'pointer',
                    fontFamily: 'inherit',
                    opacity: (!isValid || sending) ? 0.6 : 1,
                    transition: 'background 0.2s ease, transform 0.2s ease, opacity 0.2s ease',
                  }}
                >
                  {sending ? (
                    <>
                      <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.6s linear infinite', display: 'inline-block' }} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sidebar Info */}
        <aside>
          <div style={{
            padding: '28px 24px', background: 'var(--bg-card)',
            border: '1px solid var(--border)', borderRadius: '16px',
            position: 'sticky', top: '80px',
          }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px' }}>
              Get in Touch
            </h3>

            {[
              { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>), label: 'Response Time', value: 'Within 48 hours' },
              { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>), label: 'Preferred Method', value: 'Use the contact form' },
              { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>), label: 'Privacy', value: 'Your data stays private' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '14px 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{item.label}</p>
                  <p style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>{item.value}</p>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '20px', padding: '16px', background: 'var(--accent-light)', borderRadius: '10px', borderLeft: '3px solid var(--accent)' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                <strong style={{ color: 'var(--accent)' }}>Tip:</strong> For bug reports, please include the tool name and steps to reproduce the issue.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input:focus, textarea:focus {
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 3px var(--accent-light) !important;
        }
        @media (max-width: 768px) {
          .static-content-inner > div {
            grid-template-columns: 1fr !important;
          }
          form > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
