import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-title">
          Everything You Need
          <br />
          to Get <em className='hero-accent'>Things Done.</em>
        </h1>

        <p className="hero-subtitle">
          Fast, clean, and free utilities to simplify your daily work. Toolmint
          delivers high-performance text analysis with a premium, focused
          interface.
        </p>

        <a href="#tools" className="hero-cta">
          Scroll down to discover
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </a>
      </div>
    </section>
  );
}
