'use client';

import { useState, useRef } from 'react';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

export default function CaseConverter() {
  const [text, setText, clearText] = useLocalStorage('seo-cc-text', '');
  const [converted, setConverted] = useState('');
  const [activeCase, setActiveCase] = useState(null);
  const textareaRef = useRef(null);
  const hasText = text.trim().length > 0;

  const handleClear = () => { clearText(); setConverted(''); setActiveCase(null); textareaRef.current?.focus(); };

  const handlePasteCopy = async () => {
    if (converted) { await navigator.clipboard.writeText(converted); }
    else if (hasText) { await navigator.clipboard.writeText(text); }
    else { const c = await navigator.clipboard.readText(); setText(c); }
  };

  const convertCase = (type) => {
    setActiveCase(type);
    if (type === 'upper') setConverted(text.toUpperCase());
    else if (type === 'lower') setConverted(text.toLowerCase());
    else if (type === 'capitalize') setConverted(text.toLowerCase().split(/(\s+)/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(''));
    else if (type === 'sentence') setConverted(text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase()));
    else if (type === 'toggle') setConverted(text.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(''));
  };

  const opts = [
    { key: 'upper', label: 'UPPERCASE' }, { key: 'lower', label: 'lowercase' },
    { key: 'capitalize', label: 'Capitalize' }, { key: 'sentence', label: 'Sentence case' },
    { key: 'toggle', label: 'tOGGLE' },
  ];

  return (
    <>
      <section className="tool-page-header"><div className="container"><h1>Case Converter</h1><p>Toggle between uppercase, lowercase and capitalize instantly.</p></div></section>
      <section className="editor-section"><div className="container"><div className="editor-wrapper">
        <div className="writing-area">
          <div className="writing-toolbar">
            <button className="toolbar-btn" onClick={handleClear}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>Clear</button>
            <button className="toolbar-btn" onClick={handlePasteCopy}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>{converted ? 'Copy Result' : hasText ? 'Copy' : 'Paste'}</button>
          </div>
          <textarea ref={textareaRef} className="writing-textarea" placeholder="Start typing or paste your content here..." value={text} onChange={(e) => { setText(e.target.value); setConverted(''); setActiveCase(null); }} />
          <div className="writing-footer" style={{ flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
            {opts.map(o => (<button key={o.key} className="check-results-btn" onClick={() => convertCase(o.key)} disabled={!hasText} style={{ padding: '10px 18px', fontSize: '0.82rem', background: activeCase === o.key ? 'var(--accent-hover)' : 'var(--accent)' }}>{o.label}</button>))}
          </div>
        </div>
        <div className="results-area">
          {!converted ? (
            <div className="results-placeholder"><div className="results-placeholder-icon"><span style={{ fontSize: '1.2rem', fontWeight: 700 }}>Tt</span></div><h3>Case Engine</h3><p>Select a case option<br/>to see the result.</p></div>
          ) : (
            <div className="results-content results-fade-in">
              <div className="results-header"><h3>Converted Result</h3><button className="fix-all-btn" onClick={() => navigator.clipboard.writeText(converted)}>Copy</button></div>
              <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}><p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{converted}</p></div>
            </div>
          )}
        </div>
      </div></div></section>
    </>
  );
}
