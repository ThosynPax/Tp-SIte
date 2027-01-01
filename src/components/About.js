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

  const addRef = (url) => {
    return url.includes('?')
      ? `${url}&ref=thosynpax.com`
      : `${url}?ref=thosynpax.com`;
  };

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
        .tp-page-section h2.roles-grid {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.45rem, 2.5vw, 1.9rem);
          margin-bottom: 1rem;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--header-color);
        }
        .tp-page-section ul {
          margin: 0.5rem 0 0 0;
          padding-left: 1rem;
        }
        .tp-page-section ul li {
          margin-bottom: 0.8rem;
          line-height: 1.6;
          font-size: 1.05rem;
          padding: 0;
          color: var(--text-color);
        }
        .tp-about-block {
          margin-top: 3.5rem;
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

              <div className="tp-about-block">
                <span className="tp-section-label">&#123; Recent Roles &amp; Impact &#125;</span>
                <h2 className="roles-grid">Recent Roles &amp; Impact</h2>
                <ul>
                  <li>
                    Since 2022, over 5,000 people, from complete beginners to working professionals, have gone through my teaching programmes, learning product thinking, practical tech skills, and how to build careers that travel.
                  </li>
                  <li>
                    I founded <a href={addRef('https://www.withpaste.com/')} target="_blank" rel="noopener noreferrer" className="brand-link">PASTE</a>, an applied tech education ecosystem where people learn by building, collaborating, and shipping real-world products. It is where my work on the Business of Learning lives.
                  </li>
                  <li>
                    I lead <a href={addRef('https://afribreath.com')} target="_blank" rel="noopener noreferrer" className="brand-link">Afribreath</a>, a global digital infrastructure firm powering the digital frontier. We provision high-scale IT services, systems analysis, and elite talent pipelines for international partners.
                  </li>
                  <li>
                    I run <Link to="/lab" className="brand-link">The Product Lab</Link>, our product studio, where I design and build practical tools and learning products for PASTE and other founders.
                  </li>
                  <li>
                    I co-founded <a href={addRef('https://www.inmail.ng/')} target="_blank" rel="noopener noreferrer" className="brand-link">InFlect Innovations</a> to support new tech ideas.
                  </li>
                  <li>
                    Freelancer and operator since 2015, transitioning from running a digital agency into full-time product architecture and tech education.
                  </li>
                </ul>
              </div>

              <div className="tp-about-block">
                <span className="tp-section-label">&#123; Publications &#125;</span>
                <h2 className="roles-grid">Publications</h2>
                <ul>
                  <li>
                    &ldquo;Tech Jobstorming: How to Build a Professional Network in the Tech Industry&rdquo;, published on <a href={addRef('https://peopleofcolorintech.com/articles/tech-jobstorming-how-to-build-a-professional-network-in-the-tech-industry/')} target="_blank" rel="noopener noreferrer" className="brand-link">POCIT (People of Color in Tech)</a>.
                  </li>
                  <li>
                    &ldquo;Adapting to the Rise of No-Code Platforms in Nigeria&rdquo;, published on <a href={addRef('https://medium.com/design-bootcamp/adapting-to-the-rise-of-no-code-platforms-in-nigeria-2cfb51dd7409')} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                  <li>
                    &ldquo;Tech Jobstorming: Navigating the Job Market and Finding Job Opportunities in Tech&rdquo;, published on <a href={addRef('https://medium.com/design-bootcamp/tech-jobstorming-navigating-the-job-market-and-finding-job-opportunities-in-tech-30f6339fb155')} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                  <li>
                    &ldquo;Comprehensive Software Development Learning Roadmap&rdquo;, published on <a href={addRef('https://medium.com/design-bootcamp/comprehensive-software-development-learning-roadmap-47347a8b978b')} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
