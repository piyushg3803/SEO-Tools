'use client';

import { useState } from 'react';
import LoadingAnimation from './LoadingAnimation';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

function minifyHTML(html) {
  let minified = html
    .replace(/<!--[\s\S]*?-->/g, '')              // remove comments
    .replace(/>\s+</g, '><')                      // remove whitespace between tags
    .replace(/\s{2,}/g, ' ')                      // collapse multiple spaces
    .replace(/^\s+|\s+$/gm, '')                   // trim each line
    .replace(/\n+/g, '')                           // remove newlines
    .replace(/\s+>/g, '>')                         // space before >
    .replace(/>\s+/g, '>')                         // space after >
    .replace(/\s+</g, '<');                        // space before <

  return minified.trim();
}

export default function HTMLMinifier() {
  const [input, setInput, clearInput] = useLocalStorage('seo-hm-input', '');
  const [output, setOutput] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasText = input.trim().length > 0;

  const handleMinify = () => {
    setLoading(true);
    setProcessed(true);
    setTimeout(() => {
      const minified = minifyHTML(input);
      const originalSize = new Blob([input]).size;
      const minifiedSize = new Blob([minified]).size;
      const savings = originalSize > 0 ? (((originalSize - minifiedSize) / originalSize) * 100).toFixed(1) : 0;
      setOutput(minified);
      setStats({ originalSize, minifiedSize, savings });
      setLoading(false);
    }, 700);
  };

  const handleClear = () => {
    clearInput(); setOutput(''); setStats(null); setProcessed(false); setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePasteCopy = async () => {
    if (hasText) { await navigator.clipboard.writeText(input); }
    else { const c = await navigator.clipboard.readText(); setInput(c); }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setInput(ev.target.result);
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <section className="tool-page-header">
        <div className="container">
          <h1>HTML Minifier</h1>
          <p>Compress HTML code to reduce file size and improve load times.</p>
        </div>
      </section>

      <section className="editor-section">
        <div className="container">
          <div className="editor-wrapper">
            {/* Input Area */}
            <div className="writing-area">
              <div className="writing-toolbar">
                <button className="toolbar-btn" onClick={handleClear}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
                  Clear
                </button>
                <button className="toolbar-btn" onClick={handlePasteCopy}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>
                  {hasText ? 'Copy' : 'Paste'}
                </button>
                <label className="toolbar-btn upload-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload
                  <input type="file" accept=".html,.htm,.txt" onChange={handleFileUpload} />
                </label>
              </div>

              <textarea
                className="writing-textarea"
                placeholder="Paste your HTML code here..."
                value={input}
                onChange={(e) => { setInput(e.target.value); setOutput(''); setStats(null); setProcessed(false); }}
                style={{ fontFamily: '"SF Mono","Fira Code","Consolas",monospace', fontSize: '0.85rem', lineHeight: 1.5, tabSize: 2 }}
              />

              <div className="writing-footer">
                <button className="check-results-btn" onClick={handleMinify} disabled={!hasText}>
                  Minify HTML
                </button>
              </div>
            </div>

            {/* Results Area */}
            <div className="results-area">
              {loading ? (
                <LoadingAnimation text="Minifying HTML..." />
              ) : !processed || !output ? (
                <div className="results-placeholder">
                  <div className="results-placeholder-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/>
                      <line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>
                    </svg>
                  </div>
                  <h3>Minifier Engine</h3>
                  <p>Your compressed HTML<br/>will appear here.</p>
                </div>
              ) : (
                <div className="results-content results-fade-in">
                  <div className="results-header">
                    <h3>Minified Output</h3>
                    <button className="fix-all-btn" onClick={handleCopy}>{copied ? '✓ Copied' : 'Copy'}</button>
                  </div>

                  <div className="results-metrics">
                    <div className="metric-item">
                      <div className="metric-value">{stats.originalSize}B</div>
                      <div className="metric-label">Original</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{stats.minifiedSize}B</div>
                      <div className="metric-label">Minified</div>
                    </div>
                    <div className="metric-item" style={{ gridColumn: 'span 2' }}>
                      <div className="metric-value" style={{ color: 'var(--dot-green)' }}>{stats.savings}%</div>
                      <div className="metric-label">Reduction</div>
                    </div>
                  </div>

                  <div style={{ padding: '12px 16px', flex: 1, overflowY: 'auto', maxHeight: '180px' }}>
                    <pre style={{
                      fontSize: '0.78rem',
                      fontFamily: '"SF Mono","Fira Code","Consolas",monospace',
                      color: 'var(--text-secondary)',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all',
                      lineHeight: 1.5,
                      margin: 0,
                    }}>{output}</pre>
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
