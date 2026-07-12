'use client';

import { useState } from 'react';
import LoadingAnimation from './LoadingAnimation';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

export default function JSONFormatter() {
  const [input, setInput, clearInput] = useLocalStorage('seo-jf-input', '');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useLocalStorage('seo-jf-mode', 'beautify');
  const [loading, setLoading] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasText = input.trim().length > 0;

  const handleFormat = () => {
    setLoading(true);
    setProcessed(true);
    setError('');
    setTimeout(() => {
      try {
        const parsed = JSON.parse(input);
        if (mode === 'beautify') {
          setOutput(JSON.stringify(parsed, null, 2));
        } else {
          setOutput(JSON.stringify(parsed));
        }
        setError('');
      } catch (e) {
        setOutput('');
        // Extract useful error info
        const msg = e.message;
        const posMatch = msg.match(/position (\d+)/);
        let detail = msg;
        if (posMatch) {
          const pos = parseInt(posMatch[1]);
          const line = input.substring(0, pos).split('\n').length;
          const col = pos - input.lastIndexOf('\n', pos - 1);
          detail = `${msg} (Line ${line}, Column ${col})`;
        }
        setError(detail);
      }
      setLoading(false);
    }, 600);
  };

  const handleClear = () => {
    clearInput(); setOutput(''); setError(''); setProcessed(false); setCopied(false);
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

  const modes = [
    { key: 'beautify', label: 'Beautify' },
    { key: 'minify', label: 'Minify' },
  ];

  return (
    <>
      <section className="tool-page-header">
        <div className="container">
          <h1>JSON Formatter</h1>
          <p>Beautify, minify and validate JSON data with instant feedback.</p>
        </div>
      </section>

      <section className="editor-section">
        <div className="container">
          <div className="editor-wrapper">
            {/* Input Area */}
            <div className="writing-area">
              <div className="writing-toolbar" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {modes.map(m => (
                    <button key={m.key} className="toolbar-btn" onClick={() => setMode(m.key)} style={{
                      background: mode === m.key ? 'var(--accent-light)' : 'transparent',
                      color: mode === m.key ? 'var(--accent)' : 'var(--text-secondary)',
                      fontWeight: mode === m.key ? 600 : 500,
                    }}>{m.label}</button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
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
                    <input type="file" accept=".json,.txt" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>

              <textarea
                className="writing-textarea"
                placeholder='Paste your JSON here, e.g. {"key": "value"}'
                value={input}
                onChange={(e) => { setInput(e.target.value); setOutput(''); setError(''); setProcessed(false); }}
                style={{ fontFamily: '"SF Mono","Fira Code","Consolas",monospace', fontSize: '0.85rem', lineHeight: 1.5, tabSize: 2 }}
              />

              <div className="writing-footer">
                <button className="check-results-btn" onClick={handleFormat} disabled={!hasText}>
                  Format JSON
                </button>
              </div>
            </div>

            {/* Results Area */}
            <div className="results-area">
              {loading ? (
                <LoadingAnimation text="Formatting JSON..." />
              ) : !processed ? (
                <div className="results-placeholder">
                  <div className="results-placeholder-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/>
                      <path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/>
                    </svg>
                  </div>
                  <h3>JSON Engine</h3>
                  <p>Your formatted JSON<br/>will appear here.</p>
                </div>
              ) : error ? (
                <div className="results-content results-fade-in">
                  <div className="results-header">
                    <h3 style={{ color: '#ef4444' }}>Validation Error</h3>
                  </div>
                  <div style={{ padding: '20px', flex: 1 }}>
                    <div style={{
                      padding: '16px',
                      background: 'rgba(239,68,68,0.08)',
                      borderRadius: '10px',
                      border: '1px solid rgba(239,68,68,0.2)',
                    }}>
                      <p style={{ fontSize: '0.72rem', fontWeight: 600, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>PARSE ERROR</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5, fontFamily: 'monospace' }}>{error}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="results-content results-fade-in">
                  <div className="results-header">
                    <h3>{mode === 'beautify' ? 'Beautified' : 'Minified'} JSON</h3>
                    <button className="fix-all-btn" onClick={handleCopy}>{copied ? '✓ Copied' : 'Copy'}</button>
                  </div>

                  <div className="results-metrics">
                    <div className="metric-item">
                      <div className="metric-value">{input.length}</div>
                      <div className="metric-label">Input Size</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{output.length}</div>
                      <div className="metric-label">Output Size</div>
                    </div>
                  </div>

                  <div style={{ padding: '12px 16px', flex: 1, overflowY: 'auto', maxHeight: '200px' }}>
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
