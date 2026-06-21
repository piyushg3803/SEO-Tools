'use client';

import { useState, useCallback } from 'react';
import './WordCounter.css';

function generatePassword(length, options) {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let chars = '';
  const required = [];
  if (options.uppercase) { chars += upper; required.push(upper); }
  if (options.lowercase) { chars += lower; required.push(lower); }
  if (options.numbers) { chars += numbers; required.push(numbers); }
  if (options.symbols) { chars += symbols; required.push(symbols); }
  if (!chars) chars = lower;

  let password = '';
  // Ensure at least one from each required set
  required.forEach(set => { password += set[Math.floor(Math.random() * set.length)]; });
  // Fill rest
  for (let i = password.length; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  // Shuffle
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

function getStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 2) return { label: 'Weak', color: '#ef4444', pct: 25 };
  if (score <= 4) return { label: 'Fair', color: '#f59e0b', pct: 50 };
  if (score <= 5) return { label: 'Strong', color: '#3b82f6', pct: 75 };
  return { label: 'Very Strong', color: '#22c55e', pct: 100 };
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({ uppercase: true, lowercase: true, numbers: true, symbols: true });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = useCallback(() => {
    setPassword(generatePassword(length, options));
    setCopied(false);
  }, [length, options]);

  const handleCopy = () => { navigator.clipboard.writeText(password); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const toggleOption = (key) => setOptions(prev => ({ ...prev, [key]: !prev[key] }));

  const strength = password ? getStrength(password) : null;
  const checkboxStyle = (checked) => ({
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px',
    background: checked ? 'var(--accent-light)' : 'transparent',
    border: `1px solid ${checked ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius: '8px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 500,
    color: checked ? 'var(--accent)' : 'var(--text-secondary)', transition: 'all 0.15s ease',
  });

  return (
    <>
      <section className="tool-page-header"><div className="container"><h1>Password Generator</h1><p>Create strong, secure passwords with customizable complexity.</p></div></section>
      <section className="editor-section"><div className="container"><div className="editor-wrapper">
        <div className="writing-area">
          <div style={{ padding: '24px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Length slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Password Length</label>
                <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent)' }}>{length}</span>
              </div>
              <input type="range" min="4" max="64" value={length} onChange={(e) => setLength(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>4</span><span>64</span>
              </div>
            </div>
            {/* Options */}
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block', marginBottom: '10px' }}>Character Types</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {[{ key: 'uppercase', label: 'ABC Uppercase' }, { key: 'lowercase', label: 'abc Lowercase' },
                  { key: 'numbers', label: '123 Numbers' }, { key: 'symbols', label: '#$% Symbols' }].map(opt => (
                  <div key={opt.key} onClick={() => toggleOption(opt.key)} style={checkboxStyle(options[opt.key])}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '4px', border: `2px solid ${options[opt.key] ? 'var(--accent)' : 'var(--border)'}`, background: options[opt.key] ? 'var(--accent)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {options[opt.key] && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                    </div>
                    {opt.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="writing-footer"><button className="check-results-btn" onClick={handleGenerate}>Generate Password</button></div>
        </div>
        {/* Results */}
        <div className="results-area">
          {!password ? (
            <div className="results-placeholder"><div className="results-placeholder-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div><h3>Password Engine</h3><p>Configure options and<br/>click Generate.</p></div>
          ) : (
            <div className="results-content results-fade-in">
              <div className="results-header"><h3>Generated Password</h3><button className="fix-all-btn" onClick={handleCopy}>{copied ? '✓ Copied' : 'Copy'}</button></div>
              <div style={{ padding: '20px' }}>
                <div style={{ padding: '16px', background: 'var(--accent-light)', borderRadius: '10px', fontFamily: '"SF Mono","Fira Code","Consolas",monospace', fontSize: '1.05rem', fontWeight: 600, color: 'var(--accent)', wordBreak: 'break-all', lineHeight: 1.6, letterSpacing: '0.03em', textAlign: 'center' }}>{password}</div>
                {/* Strength bar */}
                <div style={{ marginTop: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>STRENGTH</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: strength.color }}>{strength.label}</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${strength.pct}%`, background: strength.color, borderRadius: '3px', transition: 'width 0.4s ease, background 0.4s ease' }} />
                  </div>
                </div>
              </div>
              <div className="results-metrics" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="metric-item"><div className="metric-value">{password.length}</div><div className="metric-label">Length</div></div>
                <div className="metric-item"><div className="metric-value">{new Set(password).size}</div><div className="metric-label">Unique Chars</div></div>
              </div>
              <div style={{ padding: '12px 16px', textAlign: 'center' }}>
                <button className="toolbar-btn" onClick={handleGenerate} style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                  Regenerate
                </button>
              </div>
            </div>
          )}
        </div>
      </div></div></section>
    </>
  );
}
