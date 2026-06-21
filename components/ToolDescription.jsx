import Link from 'next/link';
import toolsConfig from '@/lib/toolsConfig';
import './ToolDescription.css';

export default function ToolDescription({ title, description, features, currentSlug }) {
  const sidebarTools = toolsConfig.filter(t => t.slug !== currentSlug).slice(0, 5);

  return (
    <section className="tool-description-section">
      <div className="container tool-description-inner">
        {/* Main Description — 80% */}
        <div className="tool-description-main">
          <h2>{title}</h2>
          <p>{description}</p>

          {features && features.length > 0 && (
            <div className="tool-feature-cards">
              {features.map((f, i) => (
                <div className="tool-feature-card" key={i}>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar — 20% */}
        <aside className="tool-sidebar">
          <div className="tool-sidebar-card">
            <p className="tool-sidebar-title">Related Utilities</p>
            <div className="tool-sidebar-list">
              {sidebarTools.map(tool => (
                <Link key={tool.name} href={tool.href} className="tool-sidebar-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
