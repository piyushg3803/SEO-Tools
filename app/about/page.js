import Link from 'next/link';
import toolsConfig from '@/lib/toolsConfig';
import '@/components/StaticPages.css';

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    title: 'Fast & Lightweight',
    desc: 'Every tool loads instantly with zero bloat. No heavy frameworks, no unnecessary scripts — just pure performance.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Free Without Registration',
    desc: 'Access every tool instantly — no signups, no subscriptions, no paywalls. Just open and start working.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: 'Modern Experience',
    desc: 'A clean, distraction-free interface designed with attention to detail. Dark mode, responsive layout, and smooth animations.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    title: 'SEO-Focused Utilities',
    desc: 'Purpose-built tools for content optimization, keyword analysis, metadata generation, and technical SEO tasks.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: 'Mobile-Friendly',
    desc: 'Fully responsive design that works flawlessly across desktops, tablets, and smartphones.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
    title: 'Constantly Improving',
    desc: 'New tools and features are added regularly based on user feedback and industry trends.',
  },
];

const stats = [
  { value: '11+', label: 'Free Tools' },
  { value: '100%', label: 'Free Access' },
  { value: '∞', label: 'Usage Limit' },
];

export const metadata = {
  title: 'About Toolmint | Free SEO & Web Tools for Creators and Developers',
  description: 'Discover Toolmint — a modern platform offering free SEO, writing, and developer tools designed for speed, simplicity, and productivity.',
  keywords: 'about Toolmint, free SEO tools, web tools platform, developer tools, content tools',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="static-page-header">
        <div className="container">
          <h1>About Toolmint</h1>
          <p>Everything you need to get things done.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="static-content">
        <div className="static-content-inner">
          <p style={{ fontSize: '1.05rem', lineHeight: 1.85 }}>
            Toolmint was created with one simple idea in mind — online tools should be <strong>fast</strong>, <strong>simple</strong>, and <strong>actually useful</strong>.
          </p>
          <p>
            In a world filled with cluttered websites, aggressive popups, and complicated dashboards, Toolmint focuses on delivering a clean and modern experience for creators, developers, bloggers, students, and SEO professionals.
          </p>
          <p>
            From writing utilities and SEO generators to developer-focused formatting tools, every feature on Toolmint is designed to save time and improve workflow without requiring signups, subscriptions, or unnecessary distractions.
          </p>
          <p>
            We believe productivity tools should feel lightweight, accessible, and available to everyone. That is why all Toolmint tools are <strong>completely free to use</strong>.
          </p>

          {/* Stats */}
          <div className="about-stats">
            {stats.map((s, i) => (
              <div className="about-stat-item" key={i}>
                <div className="about-stat-value">{s.value}</div>
                <div className="about-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Features */}
          <h2>Why Choose Toolmint</h2>
          <div className="about-features">
            {features.map((f, i) => (
              <div className="about-feature-card" key={i}>
                <div className="about-feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Mission */}
          <div className="about-mission">
            <div className="about-mission-inner">
              <div className="about-mission-text">
                <h2>Our Mission</h2>
                <p>
                  Whether you&apos;re optimizing content, formatting code, generating SEO metadata, or simply counting words, Toolmint is built to help you work smarter and faster.
                </p>
                <p>
                  Our goal is to build the most useful, accessible, and beautifully designed collection of web tools — and keep them free for everyone, forever.
                </p>
              </div>
              <div className="about-mission-highlight">
                <blockquote>&ldquo;Productivity tools should feel lightweight, accessible, and available to everyone.&rdquo;</blockquote>
                <cite>— The Toolmint Team</cite>
              </div>
            </div>
          </div>

          {/* Tools CTA */}
          <h2>Explore Our Tools</h2>
          <p>We currently offer {toolsConfig.length} free tools across SEO, writing, and development categories:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
            {toolsConfig.map(tool => (
              <Link
                key={tool.slug}
                href={tool.href}
                style={{
                  padding: '8px 18px',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                  background: 'var(--accent-light)',
                  borderRadius: '8px',
                  transition: 'background 0.15s ease, transform 0.15s ease',
                }}
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
