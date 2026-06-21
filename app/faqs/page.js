import FAQAccordion from '@/components/FAQAccordion';
import '@/components/StaticPages.css';

export const metadata = {
  title: 'FAQs | Toolmint Free SEO & Web Tools',
  description: 'Find answers to common questions about Toolmint, our SEO tools, privacy practices, and how our free online utilities work.',
  keywords: 'Toolmint FAQ, frequently asked questions, SEO tools help, free tools FAQ',
};

export default function FAQsPage() {
  return (
    <>
      <section className="static-page-header">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about Toolmint and our free tools.</p>
        </div>
      </section>

      <section className="static-content">
        <div className="static-content-inner">
          <FAQAccordion />

          {/* CTA */}
          <div style={{
            marginTop: '56px',
            padding: '40px',
            background: 'var(--accent-light)',
            borderRadius: '16px',
            textAlign: 'center',
            border: '1px solid var(--border)',
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px', paddingBottom: 0 }}>
              Still have questions?
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you.
            </p>
            <a
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 28px', fontSize: '0.9rem', fontWeight: 600,
                color: '#fff', background: 'var(--accent)', borderRadius: '10px',
                transition: 'background 0.2s ease, transform 0.2s ease',
              }}
            >
              Contact Us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
