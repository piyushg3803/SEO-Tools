'use client';

import { useState, useRef, useCallback } from 'react';
import LoadingAnimation from './LoadingAnimation';
import { useLocalStorage } from '../lib/useLocalStorage';
import './WordCounter.css';

function analyzeText(text) {
  if (!text.trim()) return null;

  const words = text.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const charCount = text.length;
  const charNoSpaces = text.replace(/\s/g, '').length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const sentenceCount = sentences.length;
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  const paragraphCount = paragraphs.length || 1;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  // Simple grammar/style issues detection
  const issues = [];

  // Double spaces
  const doubleSpaceMatch = text.match(/  +/g);
  if (doubleSpaceMatch) {
    issues.push({
      id: 'double-space',
      type: 'Formatting',
      text: 'Double spaces detected',
      highlight: '  ',
      fix: ' ',
      description: `Found ${doubleSpaceMatch.length} instance(s) of extra spacing.`,
    });
  }

  // Repeated words
  const repeatedWordRegex = /\b(\w+)\s+\1\b/gi;
  const repeatedMatch = text.match(repeatedWordRegex);
  if (repeatedMatch) {
    repeatedMatch.forEach((match, i) => {
      const word = match.split(/\s+/)[0];
      issues.push({
        id: `repeated-${i}`,
        type: 'Repetition',
        text: `Repeated word: "${word}"`,
        highlight: match,
        fix: word,
        description: `"${match}" → "${word}"`,
      });
    });
  }

  // Sentences starting with lowercase (after first)
  const lowerSentences = sentences.slice(1).filter(s => {
    const trimmed = s.trim();
    return trimmed.length > 0 && /^[a-z]/.test(trimmed);
  });
  if (lowerSentences.length > 0) {
    lowerSentences.forEach((s, i) => {
      const trimmed = s.trim();
      issues.push({
        id: `lowercase-${i}`,
        type: 'Capitalization',
        text: `Sentence starts with lowercase`,
        highlight: trimmed.charAt(0),
        fix: trimmed.charAt(0).toUpperCase(),
        description: `"${trimmed.substring(0, 30)}..." should be capitalized.`,
      });
    });
  }

  // Very long sentences (>40 words)
  sentences.forEach((s, i) => {
    const wc = s.trim().split(/\s+/).filter(w => w.length > 0).length;
    if (wc > 40) {
      issues.push({
        id: `long-sentence-${i}`,
        type: 'Readability',
        text: `Long sentence (${wc} words)`,
        highlight: '',
        fix: '',
        description: 'Consider breaking this into shorter sentences for clarity.',
      });
    }
  });

  // Trailing whitespace on lines
  const trailingWs = text.match(/[ \t]+$/gm);
  if (trailingWs && trailingWs.length > 0) {
    issues.push({
      id: 'trailing-ws',
      type: 'Formatting',
      text: 'Trailing whitespace found',
      highlight: '',
      fix: '',
      description: `${trailingWs.length} line(s) have trailing spaces.`,
    });
  }

  return {
    wordCount,
    charCount,
    charNoSpaces,
    sentenceCount,
    paragraphCount,
    readingTime,
    issues,
  };
}

/** Compute quick stats for a selected substring */
function analyzeSelection(sel) {
  if (!sel || !sel.trim()) return null;
  const words = sel.trim().split(/\s+/).filter(w => w.length > 0);
  const sentences = sel.split(/[.!?]+/).filter(s => s.trim().length > 0);
  return {
    words: words.length,
    chars: sel.length,
    sentences: sentences.length,
  };
}

export default function WordCounter() {
  const [text, setText, clearText] = useLocalStorage('seo-wc-text', '');
  const [results, setResults] = useState(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectionStats, setSelectionStats] = useState(null);
  const textareaRef = useRef(null);

  const hasText = text.trim().length > 0;

  const handleClear = () => {
    clearText();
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
    reader.onload = (ev) => {
      setText(ev.target.result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCheckResults = () => {
    setLoading(true);
    setAnalyzed(true);
    setTimeout(() => {
      const analysis = analyzeText(text);
      setResults(analysis);
      setLoading(false);
    }, 800);
  };

  const handleFix = (issue) => {
    if (issue.highlight && issue.fix !== undefined) {
      setText(prev => prev.replace(issue.highlight, issue.fix));
      setTimeout(() => {
        const updated = text.replace(issue.highlight, issue.fix);
        setResults(analyzeText(updated));
      }, 50);
    }
  };

  const handleFixAll = () => {
    let updated = text;
    results?.issues.forEach(issue => {
      if (issue.highlight && issue.fix !== undefined && issue.fix !== '') {
        updated = updated.replace(issue.highlight, issue.fix);
      }
    });
    setText(updated);
    setTimeout(() => {
      setResults(analyzeText(updated));
    }, 50);
  };

  /** Read the current textarea selection and compute stats */
  const handleSelectionChange = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { selectionStart, selectionEnd } = ta;
    if (selectionEnd > selectionStart) {
      const selected = ta.value.substring(selectionStart, selectionEnd);
      setSelectionStats(analyzeSelection(selected));
    } else {
      setSelectionStats(null);
    }
  }, []);

  return (
    <>
      {/* Page Header */}
      <section className="tool-page-header">
        <div className="container">
          <h1>Word Counter</h1>
          <p>Analyze your text with editorial precision.</p>
        </div>
      </section>

      {/* Editor Section */}
      <section className="editor-section">
        <div className="container">
          <div className="editor-wrapper">
            {/* Writing Area — 65% */}
            <div className="writing-area">
              <div className="writing-toolbar">
                <button className="toolbar-btn" onClick={handleClear} title="Clear text">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                  </svg>
                  Clear
                </button>

                <button className="toolbar-btn" onClick={handlePasteCopy} title={hasText ? 'Copy text' : 'Paste text'}>
                  {hasText ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                    </svg>
                  )}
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
                <div className="selection-stat-divider" />
                <span className="selection-stat-pill">
                  <span className="pill-count">{selectionStats?.chars ?? 0}</span> Chars
                </span>
                <div className="selection-stat-divider" />
                <span className="selection-stat-pill">
                  <span className="pill-count">{selectionStats?.sentences ?? 0}</span> Sentences
                </span>
              </div>

              <div className="writing-footer">
                <button className="check-results-btn" onClick={handleCheckResults} disabled={!hasText}>
                  Check Results
                </button>
              </div>
            </div>

            {/* Results Area — 35% */}
            <div className="results-area">
              {loading ? (
                <LoadingAnimation text="Analyzing text..." />
              ) : !analyzed || !results ? (
                <div className="results-placeholder">
                  <div className="results-placeholder-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <h3>Metrics Engine</h3>
                  <p>Your Results will show here<br/>after analysis.</p>
                </div>
              ) : (
                <div className="results-content">
                  <div className="results-header">
                    <h3>Analysis Results</h3>
                    {results.issues.length > 1 && (
                      <button className="fix-all-btn" onClick={handleFixAll}>Fix All</button>
                    )}
                  </div>

                  <div className="results-metrics">
                    <div className="metric-item">
                      <div className="metric-value">{results.wordCount}</div>
                      <div className="metric-label">Words</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{results.charCount}</div>
                      <div className="metric-label">Characters</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{results.sentenceCount}</div>
                      <div className="metric-label">Sentences</div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-value">{results.readingTime}m</div>
                      <div className="metric-label">Read Time</div>
                    </div>
                  </div>

                  {results.issues.length > 0 && (
                    <div className="results-issues">
                      {results.issues.map(issue => (
                        <div className="issue-item" key={issue.id}>
                          <div className="issue-info">
                            <div className="issue-type">{issue.type}</div>
                            <div className="issue-text">{issue.description}</div>
                          </div>
                          {issue.highlight && issue.fix !== '' && (
                            <button className="fix-btn" onClick={() => handleFix(issue)}>Fix</button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
