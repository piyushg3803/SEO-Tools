'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeContext';
import toolsConfig from '@/lib/toolsConfig';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact Us', href: '/contact' },
];



export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isToolPage = pathname.startsWith('/tools');

  return (
    <>
      <nav className="navbar" id="navbar">
        <div className="container navbar-inner">
          {/* Logo space */}
          <div className="navbar-logo" aria-label="Logo placeholder">
            <Link href="/" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
              Toolmint
            </Link>
          </div>

          {/* Desktop links */}
          <div className="navbar-links">
            {navLinks.slice(0, 2).map(link => (
              <Link
                key={link.label}
                href={link.href}
                className={
                  (link.href === '/' && isHome) || (link.href !== '/' && pathname.startsWith(link.href)) ? 'active' : ''
                }
              >
                {link.label}
              </Link>
            ))}

            {/* Tools dropdown */}
            <div className="tools-dropdown">
              <span className={`tools-dropdown-label ${isToolPage ? 'active' : ''}`}>
                Tools
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <div className="tools-dropdown-menu">
                {toolsConfig.map(tool => (
                  <Link key={tool.name} href={tool.href}>{tool.name}</Link>
                ))}
              </div>
            </div>

            {navLinks.slice(2).map(link => (
              <Link
                key={link.label}
                href={link.href}
                className={
                  link.href !== '/' && !link.href.startsWith('/#') && pathname.startsWith(link.href) ? 'active' : ''
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="navbar-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Hamburger (mobile) */}
            <div
              className={`hamburger ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <Link
            key={link.label}
            href={link.href}
            className={(link.href === '/' && isHome) ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        {toolsConfig.map(tool => (
          <Link
            key={tool.name}
            href={tool.href}
            onClick={() => setMobileOpen(false)}
          >
            {tool.name}
          </Link>
        ))}
      </div>
    </>
  );
}
