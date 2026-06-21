import './CTABanner.css';

export default function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-banner-inner">
          <div className="cta-text">
            <h2>Found a bug? Have feedback?</h2>
            <p>
              Help us improve Toolmint by reporting issues, sharing feedback, or suggesting new features. Your input shapes the platform.
            </p>
          </div>
          <a href="mailto:goswamipiyush0308@gmail.com?subject=Toolmint Feedback" className="cta-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Send Feedback
          </a>
        </div>
      </div>
    </section>
  );
}
