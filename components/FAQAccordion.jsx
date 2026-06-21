'use client';

import { useState } from 'react';

const faqs = [
  { question: 'Are Toolmint tools completely free?', answer: 'Yes. All tools available on Toolmint are completely free to use without requiring subscriptions or account registration. We believe productivity tools should be accessible to everyone.' },
  { question: 'Do I need to create an account to use Toolmint?', answer: 'No. Toolmint is designed for instant access. Users can access and use all tools without signing up. Just open the tool you need and start working immediately.' },
  { question: 'Does Toolmint store user data?', answer: 'No personal text or content submitted into the tools is permanently stored. All processing happens locally in your browser using client-side JavaScript. Your content never leaves your device.' },
  { question: 'What kind of tools does Toolmint offer?', answer: 'Toolmint provides SEO tools (keyword density checker, meta tag generator, sitemap generator), writing utilities (word counter, case converter, lorem ipsum generator), developer tools (JSON formatter, HTML minifier, slug generator), and security tools (password generator).' },
  { question: 'Are Toolmint tools mobile-friendly?', answer: 'Yes. All Toolmint tools are fully optimized for desktops, tablets, and smartphones. The responsive design ensures a seamless experience across all screen sizes.' },
  { question: 'How accurate are the SEO tools?', answer: 'Toolmint tools are designed to provide fast and reliable results based on standard SEO and web development best practices. While we strive for maximum accuracy, results should be used as guidance alongside professional judgment.' },
  { question: 'Can beginners use Toolmint?', answer: 'Absolutely. Every tool on Toolmint is built with a beginner-friendly interface — clean layouts, clear labels, and instant results. At the same time, the tools remain powerful enough for professionals and experienced developers.' },
  { question: 'Does Toolmint use advertisements?', answer: 'Toolmint may display ads in the future to support free access and ongoing platform improvements. We are committed to keeping ads non-intrusive and maintaining a clean user experience.' },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (i) => setOpenIndex(prev => (prev === i ? -1 : i));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            style={{
              background: 'var(--bg-card)',
              border: `1px solid ${isOpen ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: '14px',
              overflow: 'hidden',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              boxShadow: isOpen ? '0 4px 20px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <button
              onClick={() => toggle(i)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '20px 24px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: isOpen ? 'var(--accent)' : 'var(--text-primary)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                lineHeight: 1.5,
                transition: 'color 0.2s ease',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{
                  width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isOpen ? 'var(--accent)' : 'var(--accent-light)',
                  color: isOpen ? '#fff' : 'var(--accent)',
                  fontSize: '0.78rem', fontWeight: 700,
                  transition: 'all 0.2s ease',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {faq.question}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                style={{ flexShrink: 0, transition: 'transform 0.25s ease', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            <div style={{
              maxHeight: isOpen ? '300px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.35s ease',
            }}>
              <div style={{
                padding: '0 24px 20px 66px',
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
              }}>
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
