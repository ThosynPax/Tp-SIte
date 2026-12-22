import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Build', path: '/work' },
    { name: 'Learn', href: 'https://www.withpaste.com/', external: true },
    { name: 'Product Lab', path: '/lab' },
    { name: 'Writing', path: '/#writing' },
    { name: 'About', path: '/#homepage-intro' },
    { name: 'Contact', path: '/#contact' },
  ];

  const isCurrentRoute = (link) => {
    if (!link.path || link.path.includes('#')) return false;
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

      <header className="tp-header">
        <div className="tp-header-inner">
          <div className="lab-logo-wrapper">
            <Link
              to="/"
              className="tp-wordmark"
              aria-current={location.pathname === '/' && !location.hash ? 'page' : undefined}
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
        </div>
      </header>
    </>
  );
};

export default Header;
