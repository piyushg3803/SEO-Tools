'use client';

import { useState } from 'react';
import LoadingAnimation from './LoadingAnimation';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

function buildSitemap(urls) {
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
  const today = new Date().toISOString().split('T')[0];
  urls.forEach(u => {
    if (u.url.trim()) {
      lines.push('  <url>');
      lines.push(`    <loc>${u.url.trim()}</loc>`);
      lines.push(`    <lastmod>${today}</lastmod>`);
      lines.push(`    <changefreq>${u.freq}</changefreq>`);
      lines.push(`    <priority>${u.priority}</priority>`);
      lines.push('  </url>');
    }
  });
  lines.push('</urlset>');
  return lines.join('\n');
}

export default function SitemapGenerator() {
  const [urls, setUrls, clearUrls] = useLocalStorage('seo-stg-urls', [{ url: '', freq: 'weekly', priority: '1.0' }]);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const addUrl = () => setUrls(prev => [...prev, { url: '', freq: 'weekly', priority: '0.8' }]);
  const removeUrl = (i) => setUrls(prev => prev.filter((_, idx) => idx !== i));
  const updateUrl = (i, key, val) => setUrls(prev => prev.map((u, idx) => idx === i ? { ...u, [key]: val } : u));
  const hasInput = urls.some(u => u.url.trim().length > 0);

  const handleGenerate = () => {
    setLoading(true); setGenerated(true);
    setTimeout(() => { setOutput(buildSitemap(urls.filter(u => u.url.trim()))); setLoading(false); setCopied(false); }, 600);
  };

  const handleCopy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleClear = () => { clearUrls(); setOutput(''); setGenerated(false); };
  const handleDownload = () => { const blob = new Blob([output], { type: 'application/xml' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'sitemap.xml'; a.click(); URL.revokeObjectURL(url); };

  const inputStyle = { width: '100%', padding: '10px 14px', fontSize: '0.85rem', border: '1px solid var(--border)', borderRadius: '8px', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'inherit', outline: 'none' };
  const labelStyle = { fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' };

  return (
    <>
      <section className="tool-page-header"><div className="container"><h1>Sitemap Generator</h1><p>Generate valid XML sitemaps for better search engine indexing.</p></div></section>
      <section className="editor-section"><div className="container"><div className="editor-wrapper">
        <div className="writing-area">
          <div className="writing-toolbar" style={{ justifyContent: 'space-between' }}>
            <button className="toolbar-btn" onClick={addUrl} style={{ color: 'var(--accent)', fontWeight: 600 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add URL
            </button>
            <button className="toolbar-btn" onClick={handleClear}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>Clear</button>
          </div>
          <div style={{ padding: '16px 20px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Column Headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px 80px 30px', gap: '8px', alignItems: 'center' }}>
              <span style={labelStyle}>Page URL</span>
              <span style={labelStyle}>Frequency</span>
              <span style={labelStyle}>Priority</span>
              <span></span>
            </div>
            {urls.map((u, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 110px 80px 30px', gap: '8px', alignItems: 'center' }}>
                <input style={inputStyle} placeholder="https://example.com/page" value={u.url} onChange={(e) => updateUrl(i, 'url', e.target.value)} />
                <select style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto', fontSize: '0.8rem' }} value={u.freq} onChange={(e) => updateUrl(i, 'freq', e.target.value)}>
                  <option value="always">Always</option><option value="hourly">Hourly</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option><option value="never">Never</option>
                </select>
                <select style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto', fontSize: '0.8rem' }} value={u.priority} onChange={(e) => updateUrl(i, 'priority', e.target.value)}>
                  {['1.0','0.9','0.8','0.7','0.6','0.5','0.4','0.3','0.2','0.1','0.0'].map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {urls.length > 1 ? <button className="toolbar-btn" onClick={() => removeUrl(i)} style={{ padding: '2px 6px', color: '#ef4444', fontSize: '0.8rem' }}>✕</button> : <span></span>}
              </div>
            ))}
          </div>
          <div className="writing-footer"><button className="check-results-btn" onClick={handleGenerate} disabled={!hasInput}>Generate Sitemap</button></div>
        </div>
        {/* Results */}
        <div className="results-area">
          {loading ? (
            <LoadingAnimation text="Generating sitemap..." />
          ) : !generated || !output ? (
            <div className="results-placeholder"><div className="results-placeholder-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg></div><h3>Sitemap Engine</h3><p>Add URLs and click<br/>Generate Sitemap.</p></div>
          ) : (
            <div className="results-content results-fade-in">
              <div className="results-header"><h3>sitemap.xml</h3>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="fix-all-btn" onClick={handleDownload} style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>Download</button>
                  <button className="fix-all-btn" onClick={handleCopy}>{copied ? '✓ Copied' : 'Copy'}</button>
                </div>
              </div>
              <div className="results-metrics">
                <div className="metric-item"><div className="metric-value">{urls.filter(u => u.url.trim()).length}</div><div className="metric-label">URLs</div></div>
                <div className="metric-item"><div className="metric-value">{output.length}B</div><div className="metric-label">File Size</div></div>
              </div>
              <div style={{ padding: '12px 16px', flex: 1, overflowY: 'auto', maxHeight: '180px' }}>
                <pre style={{ fontSize: '0.72rem', fontFamily: '"SF Mono","Fira Code","Consolas",monospace', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', wordBreak: 'break-all', lineHeight: 1.5, margin: 0 }}>{output}</pre>
              </div>
            </div>
          )}
        </div>
      </div></div></section>
    </>
  );
}
