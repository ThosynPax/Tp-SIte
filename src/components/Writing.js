import React from 'react';
import '../App.css';
import useSEO from '../hooks/useSEO';

const Writing = () => {
  useSEO({
    title: 'Writing | Thosyn Pax',
    description:
      'Writing by Thosyn Pax: Pax Trail, Letters from Pax, and The Unstill Soul.',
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
        h1.roles-grid {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.6rem, 2.8vw, 2.2rem);
          margin-bottom: 1.25rem;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--header-color);
        }
        .styled-p {
          line-height: 1.65;
          font-size: 1.05rem;
          color: var(--text-color);
          margin-bottom: 0.8rem;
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
                <span className="tp-section-label">&#123; Writing &#125;</span>
                <h1 className="roles-grid">Writing</h1>

                <p className="styled-p">
                  I write under{' '}
                  <a
                    href="https://trail.thosynpax.com/?ref=thosynpax.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                  >
                    Pax Trail
                  </a>
                  , sharing my thoughts and perspectives.
                </p>
                <p className="styled-p" style={{ marginTop: '1rem' }}>
                  I also write{' '}
                  <a
                    href="https://trail.thosynpax.com/categories/Letter-from-Pax/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                  >
                    Letters from Pax
                  </a>{' '}
                  once a month, sharing what I&apos;m working on and figuring out as I go.
                </p>
                <p className="styled-p" style={{ marginTop: '1rem' }}>
                  The{' '}
                  <a
                    href="https://thosynpax.com/unstill-soul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                  >
                    Unstill Soul 🌿
                  </a>{' '}
                  is where I write down the thoughts that come to me at random.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Writing;
