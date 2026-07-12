'use client';

import { useState } from 'react';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

function generateSlug(text, separator) {
  return text
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9\s-]/g, '')   // remove special chars
    .replace(/\s+/g, separator)      // replace spaces with separator
    .replace(new RegExp(`[${separator}]+`, 'g'), separator) // collapse multiple separators
    .replace(new RegExp(`^${separator}|${separator}$`, 'g'), ''); // trim separators
}

export default function SlugGenerator() {
  const [text, setText, clearText] = useLocalStorage('seo-sg-text', '');
  const [separator, setSeparator] = useLocalStorage('seo-sg-sep', '-');
  const [slug, setSlug] = useState('');
  const [copied, setCopied] = useState(false);

  const hasText = text.trim().length > 0;

  const handleGenerate = () => {
    setSlug(generateSlug(text, separator));
    setCopied(false);
  };

  const handleClear = () => {
    clearText();
    setSlug('');
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaste = async () => {
    if (!hasText) {
      const clip = await navigator.clipboard.readText();
      setText(clip);
    }
  };

  return (
    <>
      <section className="tool-page-header">
        <div className="container">
          <h1>Slug Generator</h1>
          <p>Create clean, SEO-friendly URL slugs from any title or text.</p>
        </div>
      </section>

      <section className="editor-section">
        <div className="container">
          <div className="editor-wrapper">
            {/* Input Area */}
            <div className="writing-area">
              <div className="writing-toolbar" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>Separator:</span>
                  {[{ key: '-', label: 'Hyphen (-)' }, { key: '_', label: 'Underscore (_)' }].map(opt => (
                    <button
                      key={opt.key}
                      className="toolbar-btn"
                      onClick={() => setSeparator(opt.key)}
                      style={{
                        background: separator === opt.key ? 'var(--accent-light)' : 'transparent',
                        color: separator === opt.key ? 'var(--accent)' : 'var(--text-secondary)',
                        fontWeight: separator === opt.key ? 600 : 500,
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button className="toolbar-btn" onClick={handleClear}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
                    Clear
                  </button>
                  {!hasText && (
                    <button className="toolbar-btn" onClick={handlePaste}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>
                      Paste
                    </button>
                  )}
                </div>
              </div>

              <textarea
                className="writing-textarea"
                placeholder="Enter your page title or text here..."
                value={text}
                onChange={(e) => { setText(e.target.value); setSlug(''); setCopied(false); }}
                style={{ minHeight: '120px' }}
              />

              <div className="writing-footer">
                <button className="check-results-btn" onClick={handleGenerate} disabled={!hasText}>
                  Generate Slug
                </button>
              </div>
            </div>

            {/* Results Area */}
            <div className="results-area">
              {!slug ? (
                <div className="results-placeholder">
                  <div className="results-placeholder-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                    </svg>
                  </div>
                  <h3>Slug Engine</h3>
                  <p>Your SEO-friendly slug<br/>will appear here.</p>
                </div>
              ) : (
                <div className="results-content results-fade-in">
                  <div className="results-header">
                    <h3>Generated Slug</h3>
                    <button className="fix-all-btn" onClick={handleCopy}>
                      {copied ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>

                  <div style={{ padding: '24px 20px' }}>
                    <div style={{
                      padding: '16px 20px',
                      background: 'var(--accent-light)',
                      borderRadius: '10px',
                      fontFamily: '"SF Mono", "Fira Code", "Consolas", monospace',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: 'var(--accent)',
                      wordBreak: 'break-all',
                      lineHeight: 1.6,
                      letterSpacing: '0.01em',
                    }}>
                      {slug}
                    </div>

                    <div style={{ marginTop: '20px', padding: '16px 0', borderTop: '1px solid var(--border)' }}>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: 500 }}>PREVIEW URL</p>
                      <p style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-secondary)',
                        fontFamily: 'monospace',
                        wordBreak: 'break-all',
                      }}>
                        https://example.com/<span style={{ color: 'var(--accent)', fontWeight: 600 }}>{slug}</span>
                      </p>
                    </div>
                  </div>

                  <div className="results-metrics" style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="metric-item">
                      <div className="metric-value">{slug.length}</div>
                      <div className="metric-label">Characters</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{slug.split(separator).length}</div>
                      <div className="metric-label">Words</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
