import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import useSEO from '../hooks/useSEO';

const Shop = () => {
  useSEO({
    title: 'Shop | Thosyn Pax',
    description: 'Shop by Thosyn Pax. Coming soon.',
  });

  return (
    <main className="site-body" style={{ marginTop: 0, paddingTop: 0 }}>
      <style>{`
        .shop-wrapper {
          padding: 0;
          font-family: 'Space Mono', monospace;
        }
        .shop-section {
          max-width: 760px;
          margin: 0 auto;
          text-align: left;
          padding: 2rem 0 4rem 0;
        }
        .shop-label {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--link-color);
          letter-spacing: 0.04em;
          margin-bottom: 0.6rem;
        }
        .shop-title {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.75rem, 3.2vw, 2.4rem);
          font-weight: 700;
          margin: 0 0 1rem 0;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--header-color);
        }
        .shop-copy {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-color);
          margin: 0 0 2rem 0;
        }
        .shop-back-btn {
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
        .shop-back-btn:hover {
          opacity: 0.82;
        }
        @media (max-width: 768px) {
          .shop-wrapper {
            padding: 0.8rem;
          }
          .shop-section {
            padding: 1.5rem 0 3rem 0;
          }
        }
      `}</style>

      <div className="wrapper shop-wrapper">
        <div className="full-width-black">
          <div className="black-section" style={{ background: 'transparent' }}>
            <section className="content-section container shop-section">
              <span className="shop-label">&#123; Shop &#125;</span>
              <h1 className="shop-title">Shop</h1>
              <p className="shop-copy">Coming soon.</p>
              <Link to="/" className="shop-back-btn">
                &larr; Back Home
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Shop;
