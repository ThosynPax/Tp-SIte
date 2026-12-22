import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'Books', path: '/books' },
    { name: 'The Lab', path: '/lab' },
  ];

  return (
    <>
      <div className="tp-announcement-strip">
        New book:{' '}
        <a
          href="https://afriheals.selar.com/216225981e"
          target="_blank"
          rel="noopener noreferrer"
          className="tp-announcement-link"
        >
          Your Role as a Business Analyst
        </a>
      </div>

      <header className="tp-header">
        <div className="tp-header-inner">
          <div className="lab-logo-wrapper">
            <Link to="/" className="tp-wordmark">
              Thosyn Pax
            </Link>
          </div>

          <nav className="tp-nav-desktop" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`tp-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="tp-header-actions">
            <a href="mailto:me@thosynpax.com" className="tp-btn-talk">
              Let&apos;s Talk
            </a>
            <button
              type="button"
              className="tp-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                  <line x1="4" y1="8" x2="20" y2="8"></line>
                  <line x1="4" y1="16" x2="20" y2="16"></line>
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className={`tp-mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`tp-mobile-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="mailto:me@thosynpax.com"
            className="tp-mobile-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      </header>
    </>
  );
};

export default Header;
