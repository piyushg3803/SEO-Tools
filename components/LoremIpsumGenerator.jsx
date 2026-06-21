'use client';

import { useState } from 'react';
import LoadingAnimation from './LoadingAnimation';
import './WordCounter.css';

const LOREM_WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');

function generateLorem(mode, count) {
  if (mode === 'words') {
    const result = [];
    for (let i = 0; i < count; i++) result.push(LOREM_WORDS[i % LOREM_WORDS.length]);
    result[0] = result[0].charAt(0).toUpperCase() + result[0].slice(1);
    return result.join(' ') + '.';
  }
  if (mode === 'sentences') {
    const sentences = [];
    for (let i = 0; i < count; i++) {
      const len = 8 + Math.floor(Math.random() * 10);
      const words = [];
      for (let j = 0; j < len; j++) words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
      words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
      sentences.push(words.join(' ') + '.');
    }
    return sentences.join(' ');
  }
  if (mode === 'paragraphs') {
    const paragraphs = [];
    for (let i = 0; i < count; i++) {
      const sentenceCount = 3 + Math.floor(Math.random() * 4);
      const sentences = [];
      for (let s = 0; s < sentenceCount; s++) {
        const len = 8 + Math.floor(Math.random() * 12);
        const words = [];
        for (let j = 0; j < len; j++) words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
        words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
        sentences.push(words.join(' ') + '.');
      }
      paragraphs.push(sentences.join(' '));
    }
    return paragraphs.join('\n\n');
  }
  return '';
}

export default function LoremIpsumGenerator() {
  const [mode, setMode] = useState('paragraphs');
  const [count, setCount] = useState(3);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setLoading(true); setGenerated(true);
    setTimeout(() => { setResult(generateLorem(mode, count)); setLoading(false); }, 600);
  };

  const handleCopy = () => { navigator.clipboard.writeText(result); };
  const handleClear = () => { setResult(''); setGenerated(false); };

  const modes = [
    { key: 'words', label: 'Words' },
    { key: 'sentences', label: 'Sentences' },
    { key: 'paragraphs', label: 'Paragraphs' },
  ];

  return (
    <>
      <section className="tool-page-header"><div className="container"><h1>Lorem Ipsum Generator</h1><p>Generate placeholder text with customizable parameters.</p></div></section>
      <section className="editor-section"><div className="container"><div className="editor-wrapper">
        <div className="writing-area">
          <div className="writing-toolbar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {modes.map(m => (
                <button key={m.key} className="toolbar-btn" onClick={() => setMode(m.key)} style={{ background: mode === m.key ? 'var(--accent-light)' : 'transparent', color: mode === m.key ? 'var(--accent)' : 'var(--text-secondary)', fontWeight: mode === m.key ? 600 : 500 }}>{m.label}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Count:</label>
              <input type="number" min="1" max="100" value={count} onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))} style={{ width: '60px', padding: '5px 8px', fontSize: '0.8rem', border: '1px solid var(--border)', borderRadius: '6px', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'inherit', outline: 'none' }} />
            </div>
          </div>
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto', minHeight: '260px' }}>
            {result ? (
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>{result}</p>
            ) : (
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', opacity: 0.6 }}>Generated text will appear here...</p>
            )}
          </div>
          <div className="writing-footer" style={{ gap: '8px' }}>
            {result && <button className="toolbar-btn" onClick={handleClear}>Clear</button>}
            {result && <button className="toolbar-btn" onClick={handleCopy}>Copy</button>}
            <button className="check-results-btn" onClick={handleGenerate}>Generate</button>
          </div>
        </div>
        <div className="results-area">
          {loading ? (
            <LoadingAnimation text="Generating text..." />
          ) : !generated || !result ? (
            <div className="results-placeholder"><div className="results-placeholder-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div><h3>Text Engine</h3><p>Configure options and<br/>click Generate.</p></div>
          ) : (
            <div className="results-content results-fade-in">
              <div className="results-header"><h3>Generation Stats</h3></div>
              <div className="results-metrics">
                <div className="metric-item"><div className="metric-value">{result.split(/\s+/).length}</div><div className="metric-label">Words</div></div>
                <div className="metric-item"><div className="metric-value">{result.length}</div><div className="metric-label">Characters</div></div>
                <div className="metric-item"><div className="metric-value">{result.split(/[.!?]+/).filter(s => s.trim()).length}</div><div className="metric-label">Sentences</div></div>
                <div className="metric-item"><div className="metric-value">{result.split(/\n\s*\n/).filter(p => p.trim()).length}</div><div className="metric-label">Paragraphs</div></div>
              </div>
            </div>
          )}
        </div>
      </div></div></section>
    </>
  );
}
