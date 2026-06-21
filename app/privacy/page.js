import Link from 'next/link';
import '@/components/StaticPages.css';

export const metadata = {
  title: 'Privacy Policy | Toolmint',
  description: 'Learn how Toolmint handles your data and privacy. All tools process data locally in your browser — no personal information is stored or shared.',
  keywords: 'privacy policy, Toolmint privacy, data protection, user data, cookies, analytics',
};

export default function PrivacyPage() {
  return (
    <>
      <section className="static-page-header">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Your privacy matters. Here&apos;s how we handle your data.</p>
        </div>
      </section>

      <section className="static-content">
        <div className="static-content-inner legal-content">

          <div className="legal-updated">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            Last updated: May 27, 2026
          </div>

          <div className="legal-highlight">
            <div className="legal-highlight-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <strong>Privacy at a Glance</strong>
              <p style={{ margin: '6px 0 0', fontSize: '0.85rem' }}>All Toolmint tools process your data locally in your browser. We do not store, transmit, or share any content you enter into our tools.</p>
            </div>
          </div>

          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy explains how Toolmint (referred to as &ldquo;the Platform,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects, uses, and protects information when you visit and use our website and tools. We are committed to protecting your privacy and ensuring transparency about our data practices.
          </p>
          <p>
            By using Toolmint, you agree to the practices described in this Privacy Policy. If you do not agree, please discontinue use of the Platform.
          </p>

          <h2>2. Information We Do Not Collect</h2>
          <p>Toolmint is designed with a privacy-first approach. We want to be clear about what we do <strong>not</strong> do:</p>
          <ul>
            <li><strong>No personal data collection</strong> — We do not collect names, email addresses, phone numbers, or any personally identifiable information (PII) through our tools.</li>
            <li><strong>No account or registration</strong> — There are no user accounts, logins, or sign-up forms. All tools are freely accessible without authentication.</li>
            <li><strong>No content storage</strong> — Any text, code, or data entered into our tools is processed entirely on the client side (in your browser). It is never sent to our servers or stored in any database.</li>
            <li><strong>No third-party data sharing</strong> — We do not sell, trade, or share user data with third parties for marketing, analytics, or any other purpose.</li>
          </ul>

          <h2>3. Information We May Collect</h2>
          <p>While we do not collect personal data through our tools, the following information may be collected through standard web interactions:</p>
          
          <h3>a. Contact Form Submissions</h3>
          <p>
            If you reach out to us via our <Link href="/contact" style={{ color: 'var(--accent)', fontWeight: 500 }}>Contact Page</Link>, we collect the information you voluntarily provide, such as your name, email address, and message content. This information is used solely to respond to your inquiry and is not shared with third parties.
          </p>

          <h3>b. Server Logs</h3>
          <p>
            Like most websites, our hosting provider may automatically collect basic server log data, including IP addresses, browser type, referring pages, and access timestamps. This data is used for security monitoring, performance optimization, and troubleshooting — not for tracking individual users.
          </p>

          <h3>c. Cookies &amp; Local Storage</h3>
          <p>
            Toolmint may use minimal cookies or browser local storage for essential functionality, such as:
          </p>
          <ul>
            <li><strong>Theme preference</strong> — Remembering your light/dark mode selection across sessions.</li>
            <li><strong>Functional state</strong> — Preserving tool settings within a single session for convenience.</li>
          </ul>
          <p>
            We do not use tracking cookies, advertising cookies, or any third-party cookie-based analytics at this time.
          </p>

          <h2>4. How Your Data is Processed</h2>
          <p>
            All Toolmint tools operate using client-side JavaScript. This means:
          </p>
          <ul>
            <li>Your text, code, and data are processed <strong>entirely within your browser</strong>.</li>
            <li>No content is transmitted to our servers during tool usage.</li>
            <li>Once you close the browser tab or navigate away, all entered data is discarded.</li>
            <li>We have no access to the content you process through our tools.</li>
          </ul>

          <h2>5. Third-Party Services</h2>
          <p>
            Toolmint may integrate or link to third-party services in the future (e.g., analytics, CDN providers, font services). If third-party services are added, this Privacy Policy will be updated to reflect what data they may collect and how it is used.
          </p>
          <p>
            Currently, Toolmint uses Google Fonts for typography, which may involve your browser making requests to Google&apos;s servers. Google&apos;s privacy policy governs the handling of data from those requests.
          </p>

          <h2>6. Children&apos;s Privacy</h2>
          <p>
            Toolmint is not specifically directed at children under the age of 13. We do not knowingly collect personal information from children. Since our tools do not require registration and do not collect PII, the risk of inadvertent data collection from minors is minimal.
          </p>

          <h2>7. Data Security</h2>
          <p>
            We take appropriate measures to ensure the security and integrity of the Platform, including:
          </p>
          <ul>
            <li>HTTPS encryption for all connections</li>
            <li>Secure hosting infrastructure</li>
            <li>Regular security reviews and updates</li>
            <li>Client-side processing to eliminate server-side data exposure</li>
          </ul>
          <p>
            While we strive to protect the Platform, no method of transmission over the Internet or method of electronic storage is 100% secure. We cannot guarantee absolute security.
          </p>

          <h2>8. Your Rights</h2>
          <p>
            Since we do not collect personal data through our tools, there is generally no personal information for us to provide, modify, or delete. However, if you have submitted information through our Contact Page, you may:
          </p>
          <ul>
            <li>Request access to the information you provided</li>
            <li>Request deletion of your contact submission</li>
            <li>Ask questions about how your data was handled</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us through our <Link href="/contact" style={{ color: 'var(--accent)', fontWeight: 500 }}>Contact Page</Link>.
          </p>

          <h2>9. Changes to This Policy</h2>
          <p>
            We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review this page periodically to stay informed about how we protect your privacy.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please reach out to us through our <Link href="/contact" style={{ color: 'var(--accent)', fontWeight: 500 }}>Contact Page</Link>.
          </p>

        </div>
      </section>
    </>
  );
}
