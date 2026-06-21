'use client';

import { useState } from 'react';
import './WordCounter.css';

export default function MetaTagGenerator() {
  const [form, setForm] = useState({ title: '', description: '', keywords: '', author: '', charset: 'UTF-8', index: 'yes', follow: 'yes' });
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const update = (key, val) => { setForm(prev => ({ ...prev, [key]: val })); setOutput(''); };

  const hasInput = form.title.trim().length > 0 || form.description.trim().length > 0;

  const handleGenerate = () => {
    const lines = [];
    if (form.charset) lines.push(`<meta charset="${form.charset}">`);
    lines.push(`<meta name="viewport" content="width=device-width, initial-scale=1.0">`);
    if (form.title.trim()) lines.push(`<title>${form.title.trim()}</title>`);
    if (form.description.trim()) lines.push(`<meta name="description" content="${form.description.trim()}">`);
    if (form.keywords.trim()) lines.push(`<meta name="keywords" content="${form.keywords.trim()}">`);
    if (form.author.trim()) lines.push(`<meta name="author" content="${form.author.trim()}">`);
    const robots = `${form.index === 'yes' ? 'index' : 'noindex'}, ${form.follow === 'yes' ? 'follow' : 'nofollow'}`;
    lines.push(`<meta name="robots" content="${robots}">`);
    setOutput(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleClear = () => { setForm({ title: '', description: '', keywords: '', author: '', charset: 'UTF-8', index: 'yes', follow: 'yes' }); setOutput(''); };

  const inputStyle = { width: '100%', padding: '10px 14px', fontSize: '0.85rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.15s ease' };
  const labelStyle = { fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' };
  const selectStyle = { ...inputStyle, cursor: 'pointer', appearance: 'auto' };

  return (
    <>
      <section className="tool-page-header"><div className="container"><h1>Meta Tag Generator</h1><p>Generate SEO-optimized meta tags for your website instantly.</p></div></section>
      <section className="editor-section"><div className="container"><div className="editor-wrapper">
        <div className="writing-area">
          <div className="writing-toolbar">
            <button className="toolbar-btn" onClick={handleClear}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>Clear
            </button>
          </div>
          <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px', overflowY: 'auto' }}>
            <div><label style={labelStyle}>Website Title *</label><input style={inputStyle} placeholder="My Awesome Website" value={form.title} onChange={(e) => update('title', e.target.value)} /></div>
            <div><label style={labelStyle}>Site Description</label><textarea style={{ ...inputStyle, minHeight: '70px', resize: 'vertical', lineHeight: 1.5 }} placeholder="A brief description of your website..." value={form.description} onChange={(e) => update('description', e.target.value)} /></div>
            <div><label style={labelStyle}>Keywords (comma separated)</label><input style={inputStyle} placeholder="seo, tools, web development" value={form.keywords} onChange={(e) => update('keywords', e.target.value)} /></div>
            <div><label style={labelStyle}>Author Name</label><input style={inputStyle} placeholder="John Doe" value={form.author} onChange={(e) => update('author', e.target.value)} /></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <div><label style={labelStyle}>Charset</label><select style={selectStyle} value={form.charset} onChange={(e) => update('charset', e.target.value)}><option>UTF-8</option><option>UTF-16</option><option>ISO-8859-1</option><option>Windows-1252</option></select></div>
              <div><label style={labelStyle}>Allow Indexing?</label><select style={selectStyle} value={form.index} onChange={(e) => update('index', e.target.value)}><option value="yes">Yes</option><option value="no">No</option></select></div>
              <div><label style={labelStyle}>Follow Links?</label><select style={selectStyle} value={form.follow} onChange={(e) => update('follow', e.target.value)}><option value="yes">Yes</option><option value="no">No</option></select></div>
            </div>
          </div>
          <div className="writing-footer"><button className="check-results-btn" onClick={handleGenerate} disabled={!hasInput}>Generate Tags</button></div>
        </div>
        {/* Results */}
        <div className="results-area">
          {!output ? (
            <div className="results-placeholder"><div className="results-placeholder-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div><h3>Meta Engine</h3><p>Fill in the form and<br/>click Generate Tags.</p></div>
          ) : (
            <div className="results-content results-fade-in">
              <div className="results-header"><h3>Generated Meta Tags</h3><button className="fix-all-btn" onClick={handleCopy}>{copied ? '✓ Copied' : 'Copy'}</button></div>
              <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
                <pre style={{ fontSize: '0.76rem', fontFamily: '"SF Mono","Fira Code","Consolas",monospace', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', wordBreak: 'break-all', lineHeight: 1.6, margin: 0 }}>{output}</pre>
              </div>
              <div className="results-metrics" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="metric-item"><div className="metric-value">{output.split('\n').length}</div><div className="metric-label">Tags</div></div>
                <div className="metric-item"><div className="metric-value">{output.length}</div><div className="metric-label">Characters</div></div>
              </div>
            </div>
          )}
        </div>
      </div></div></section>
    </>
  );
}
