import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import useSEO from '../hooks/useSEO';

const About = () => {
  useSEO({
    title: 'About | Thosyn Pax',
    description:
      'Thosyn Pax — Product Architect, Tech Educator, and Founder. Trained over 5,000 people across Africa in product thinking, tech careers, and building real things.',
  });

  return (
    <main className="site-body" style={{ marginTop: 0, paddingTop: 0 }}>
      <style>{`
        .tp-page-wrapper {
          padding: 0;
          font-family: 'Space Mono', monospace;
        }
        .tp-page-section {
          max-width: 760px;
          margin: 0 auto;
          text-align: left;
          padding: 3rem 1.25rem 4.5rem;
        }
        .tp-section-label {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--link-color);
          letter-spacing: 0.04em;
          margin-bottom: 0.6rem;
        }
        .intro-title {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.75rem, 3.2vw, 2.4rem);
          font-weight: 700;
          margin-bottom: 0.75rem;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--header-color);
        }
        .tp-page-section p {
          font-size: 1.05rem;
          line-height: 1.65;
          color: var(--text-color);
        }
        .brand-link {
          color: var(--link-color);
          font-weight: 500;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .brand-link:hover {
          color: var(--text-color);
          text-decoration: underline;
        }
      `}</style>

      <div className="wrapper tp-page-wrapper">
        <div className="full-width-black">
          <div className="black-section" style={{ background: 'transparent' }}>
            <section className="content-section container tp-page-section">
              <div className="brief-content">
                <span className="tp-section-label">&#123; Thosyn Pax &#125;</span>
                <header className="intro">
                  <h1 className="intro-title">
                    Thosyn Pax | Product Architect, Tech Educator, and Founder
                  </h1>
                </header>
                <p style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
                  I&apos;ve trained over 5,000 people across Africa, from complete beginners to working professionals, in product thinking, tech careers, and building real things.
                </p>
                <p style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                  My focus is the Business of Learning: building the products, programmes and systems that turn learning into real careers and real businesses.
                </p>
                <p style={{ marginTop: '0.5rem' }}>
                  As a <strong>Product Architect</strong>, I build stable, scalable products through{' '}
                  <Link to="/lab" className="brand-link">
                    The Product Lab
                  </Link>
                  , and help Founders &amp; CEOs avoid the &quot;Vibecoding&quot; trap.
                </p>
                <p style={{ marginTop: '0.5rem' }}>
                  As a <strong>Tech Educator</strong>, I help professionals engineer high-earning, global careers through{' '}
                  <a
                    href="https://www.withpaste.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                  >
                    PASTE
                  </a>
                  .
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
