import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import useSEO from '../hooks/useSEO';

const Books = () => {
  useSEO({
    title: 'Books | Thosyn Pax',
    description: 'Books by Thosyn Pax. Coming soon.',
  });

  return (
    <main className="site-body" style={{ marginTop: 0, paddingTop: 0 }}>
      <style>{`
        .books-wrapper {
          padding: 0;
          font-family: 'Space Mono', monospace;
        }
        .books-section {
          max-width: 760px;
          margin: 0 auto;
          text-align: left;
          padding: 2rem 0 4rem 0;
        }
        .books-label {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--link-color);
          letter-spacing: 0.04em;
          margin-bottom: 0.6rem;
        }
        .books-title {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.75rem, 3.2vw, 2.4rem);
          font-weight: 700;
          margin: 0 0 1rem 0;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--header-color);
        }
        .books-copy {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-color);
          margin: 0 0 2rem 0;
        }
        .books-back-btn {
          display: inline-block;
          background-color: var(--text-color);
          color: var(--bg-color);
          padding: 0.8rem 2rem;
          border-radius: 40px;
          font-family: 'Space Mono', monospace;
          font-size: 0.95rem;
          text-decoration: none;
          font-weight: 600;
          transition: opacity 0.2s ease;
        }
        .books-back-btn:hover {
          opacity: 0.82;
        }
        @media (max-width: 768px) {
          .books-wrapper {
            padding: 0.8rem;
          }
          .books-section {
            padding: 1.5rem 0 3rem 0;
          }
        }
      `}</style>

      <div className="wrapper books-wrapper">
        <div className="full-width-black">
          <div className="black-section" style={{ background: 'transparent' }}>
            <section className="content-section container books-section">
              <span className="books-label">&#123; Books &#125;</span>
              <h1 className="books-title">Books</h1>
              <p className="books-copy">Coming soon.</p>
              <Link to="/" className="books-back-btn">
                &larr; Back Home
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Books;
