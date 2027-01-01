import React from 'react';
import '../App.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="tp-footer">
      <style>{`
        .tp-footer {
          overflow-x: hidden;
        }
        .tp-footer-emails {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.9rem;
        }
        .tp-footer-emails a {
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .tp-footer-emails a:hover {
          color: var(--link-color);
        }
        @media (max-width: 600px) {
          .tp-footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .tp-footer-emails {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.45rem;
          }
        }
      `}</style>
      <div className="tp-footer-bottom">
        <p className="tp-footer-copy">
          &copy; 2015 - {currentYear} Thosyn Pax. All rights reserved. (V7.1.3)
        </p>

        <div className="tp-footer-emails">
          <a href="mailto:me@thosynpax.com">me@thosynpax.com</a>
          <a href="mailto:thosynpax@gmail.com">thosynpax@gmail.com</a>
        </div>

        <div className="tp-footer-socials">
          <a href="https://www.youtube.com/@thosynpaxlab" target="_blank" rel="noopener noreferrer" title="YouTube"><i className="fab fa-youtube"></i></a>
          <a href="https://instagram.com/thosynpax" target="_blank" rel="noopener noreferrer" title="Instagram"><i className="fab fa-instagram"></i></a>
          <a href="https://linkedin.com/in/thosyn-pax" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
