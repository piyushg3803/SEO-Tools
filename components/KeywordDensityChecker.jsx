'use client';

import { useState, useRef, useCallback } from 'react';
import LoadingAnimation from './LoadingAnimation';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

function analyzeKeywords(text, targetKeyword) {
  if (!text.trim()) return null;

  const words = text.trim().toLowerCase().split(/\s+/).filter(w => w.length > 0);
  const totalWords = words.length;

  // Count frequency of each word
  const freq = {};
  words.forEach(w => {
    const clean = w.replace(/[^a-z0-9'-]/g, '');
    if (clean.length > 0) {
      freq[clean] = (freq[clean] || 0) + 1;
    }
  });

  // Sort by frequency
  const sorted = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .filter(([word]) => word.length > 2); // filter out tiny words

  const topWords = sorted.slice(0, 10).map(([word, count]) => ({
    word,
    count,
    density: ((count / totalWords) * 100).toFixed(2),
  }));

  // Target keyword analysis
  let keywordResult = null;
  if (targetKeyword && targetKeyword.trim()) {
    const kw = targetKeyword.trim().toLowerCase();
    const kwCount = words.filter(w => w.replace(/[^a-z0-9'-]/g, '') === kw).length;
    keywordResult = {
      keyword: targetKeyword.trim(),
      count: kwCount,
      density: ((kwCount / totalWords) * 100).toFixed(2),
    };
  }

  return { totalWords, topWords, keywordResult };
}

/** Quick stats for a selected substring in the Keyword Density tool */
function analyzeSelectionKW(sel, targetKeyword) {
  if (!sel || !sel.trim()) return null;
  const words = sel.trim().toLowerCase().split(/\s+/).filter(w => w.length > 0);
  const totalWords = words.length;

  let kwCount = 0;
  let kwDensity = '0.00';
  if (targetKeyword && targetKeyword.trim()) {
    const kw = targetKeyword.trim().toLowerCase();
    kwCount = words.filter(w => w.replace(/[^a-z0-9'-]/g, '') === kw).length;
    kwDensity = totalWords > 0 ? ((kwCount / totalWords) * 100).toFixed(2) : '0.00';
  }

  // Top word in selection
  const freq = {};
  words.forEach(w => {
    const clean = w.replace(/[^a-z0-9'-]/g, '');
    if (clean.length > 2) freq[clean] = (freq[clean] || 0) + 1;
  });
  const topEntry = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
  const topWord = topEntry ? `"${topEntry[0]}" ×${topEntry[1]}` : '—';

  return { words: totalWords, kwCount, kwDensity, topWord, hasKw: !!(targetKeyword && targetKeyword.trim()) };
}

export default function KeywordDensityChecker() {
  const [text, setText, clearText] = useLocalStorage('seo-kdc-text', '');
  const [keyword, setKeyword, clearKeyword] = useLocalStorage('seo-kdc-keyword', '');
  const [results, setResults] = useState(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectionStats, setSelectionStats] = useState(null);
  const textareaRef = useRef(null);

  const hasText = text.trim().length > 0;

  const handleClear = () => {
    clearText();
    clearKeyword();
    setResults(null);
    setAnalyzed(false);
    setSelectionStats(null);
    textareaRef.current?.focus();
  };

  const handlePasteCopy = async () => {
    if (hasText) {
      await navigator.clipboard.writeText(text);
    } else {
      const clip = await navigator.clipboard.readText();
      setText(clip);
      textareaRef.current?.focus();
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setText(ev.target.result);
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCheckResults = () => {
    setLoading(true);
    setAnalyzed(true);
    setTimeout(() => {
      setResults(analyzeKeywords(text, keyword));
      setLoading(false);
    }, 800);
  };

  /** Read current textarea selection and compute keyword stats */
  const handleSelectionChange = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { selectionStart, selectionEnd } = ta;
    if (selectionEnd > selectionStart) {
      const selected = ta.value.substring(selectionStart, selectionEnd);
      setSelectionStats(analyzeSelectionKW(selected, keyword));
    } else {
      setSelectionStats(null);
    }
  }, [keyword]);

  return (
    <>
      <section className="tool-page-header">
        <div className="container">
          <h1>Keyword Density Checker</h1>
          <p>Analyze keyword frequency and density across your content.</p>
        </div>
      </section>

      <section className="editor-section">
        <div className="container">
          <div className="editor-wrapper">
            {/* Writing Area */}
            <div className="writing-area">
              <div className="writing-toolbar">
                <input
                  type="text"
                  placeholder="Target keyword (optional)"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    border: '1px solid var(--border)',
                    borderRadius: '6px',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    marginRight: 'auto',
                    maxWidth: '200px',
                    fontFamily: 'inherit',
                  }}
                />
                <button className="toolbar-btn" onClick={handleClear} title="Clear text">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                  </svg>
                  Clear
                </button>
                <button className="toolbar-btn" onClick={handlePasteCopy} title={hasText ? 'Copy' : 'Paste'}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                  </svg>
                  {hasText ? 'Copy' : 'Paste'}
                </button>
                <label className="toolbar-btn upload-btn" title="Upload file">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  Upload
                  <input type="file" accept=".txt,.md,.csv,.html" onChange={handleFileUpload} />
                </label>
              </div>

              <textarea
                ref={textareaRef}
                className="writing-textarea"
                placeholder="Start typing or paste your content here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onSelect={handleSelectionChange}
                onMouseUp={handleSelectionChange}
                onKeyUp={handleSelectionChange}
              />

              {/* Selection Stats Bar */}
              <div className={`selection-stats-bar${selectionStats ? ' visible' : ''}`}>
                <span className="selection-stats-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/>
                  </svg>
                  Selection
                </span>
                <span className="selection-stat-pill">
                  <span className="pill-count">{selectionStats?.words ?? 0}</span> Words
                </span>
                {selectionStats?.hasKw && (
                  <>
                    <div className="selection-stat-divider" />
                    <span className="selection-stat-pill">
                      KW <span className="pill-count">{selectionStats?.kwCount ?? 0}</span>×
                    </span>
                    <div className="selection-stat-divider" />
                    <span className="selection-stat-pill">
                      <span className="pill-count">{selectionStats?.kwDensity ?? '0.00'}%</span> Density
                    </span>
                  </>
                )}
                {!selectionStats?.hasKw && (
                  <>
                    <div className="selection-stat-divider" />
                    <span className="selection-stat-pill">
                      Top: <span className="pill-count" style={{ marginLeft: 3 }}>{selectionStats?.topWord ?? '—'}</span>
                    </span>
                  </>
                )}
              </div>

              <div className="writing-footer">
                <button className="check-results-btn" onClick={handleCheckResults} disabled={!hasText}>
                  Check Results
                </button>
              </div>
            </div>

            {/* Results Area */}
            <div className="results-area">
              {loading ? (
                <LoadingAnimation text="Analyzing keywords..." />
              ) : !analyzed || !results ? (
                <div className="results-placeholder">
                  <div className="results-placeholder-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                  </div>
                  <h3>Density Engine</h3>
                  <p>Your Results will show here<br/>after analysis.</p>
                </div>
              ) : (
                <div className="results-content results-fade-in">
                  <div className="results-header">
                    <h3>Keyword Analysis</h3>
                  </div>

                  <div className="results-metrics">
                    <div className="metric-item">
                      <div className="metric-value">{results.totalWords}</div>
                      <div className="metric-label">Total Words</div>
                    </div>
                    {results.keywordResult && (
                      <>
                        <div className="metric-item">
                          <div className="metric-value">{results.keywordResult.count}</div>
                          <div className="metric-label">Keyword Freq</div>
                        </div>
                        <div className="metric-item" style={{ gridColumn: 'span 2' }}>
                          <div className="metric-value">{results.keywordResult.density}%</div>
                          <div className="metric-label">Keyword Density</div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="results-issues" style={{ maxHeight: '300px' }}>
                    <div className="issue-type" style={{ padding: '8px 0 4px', fontSize: '0.72rem' }}>TOP REPEATED WORDS</div>
                    {results.topWords.map(item => (
                      <div className="issue-item" key={item.word}>
                        <div className="issue-info">
                          <div className="issue-text" style={{ fontWeight: 600 }}>{item.word}</div>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>
                          {item.count} ({item.density}%)
                        </span>
                      </div>
                    ))}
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
