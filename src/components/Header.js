import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Build', path: '/work' },
    { name: 'Learn', href: 'https://www.withpaste.com/', external: true },
    { name: 'Product Lab', path: '/lab' },
    { name: 'Writing', path: '/writing' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isCurrentRoute = (link) => {
    if (!link.path) return false;
    return location.pathname === link.path;
  };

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

      {mobileMenuOpen && (
        <div
          className="tp-mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <header className="tp-header">
        <div className="tp-header-inner">
          <div className="lab-logo-wrapper">
            <Link
              to="/"
              className="tp-wordmark"
              aria-current={location.pathname === '/' ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
            >
              Thosyn Pax
            </Link>
          </div>

          <nav className="tp-nav-links" aria-label="Primary navigation">
            {navLinks.map((link) => {
              if (link.external) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tp-nav-link"
                  >
                    {link.name}
                  </a>
                );
              }

              const current = isCurrentRoute(link);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`tp-nav-link ${current ? 'active' : ''}`}
                  aria-current={current ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="tp-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Toggle Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
                <line x1="4" y1="8" x2="20" y2="8"></line>
                <line x1="4" y1="16" x2="20" y2="16"></line>
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="tp-mobile-menu open" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              if (link.external) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tp-mobile-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                );
              }

              const current = isCurrentRoute(link);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`tp-mobile-link ${current ? 'active' : ''}`}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
