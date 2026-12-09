import React, { useState } from 'react';
import '../App.css';
import useSEO from '../hooks/useSEO';

// =============================================================================
// EASY-TO-EDIT CONTENT FOR thosynpax.com/work
// =============================================================================

const BOOKING_LINK = 'mailto:me@thosynpax.com?subject=Book%20a%20Call';

// Replace '' with your photo path (e.g. '/tp-black.png' or '/work-photo.jpg')
const HERO_PHOTO = '/Tpsite.jpg';

const WHO_I_HELP = [
  'Founders building a new product or trying to get an existing one back on track.',
  'Teams with an idea or AI-built prototype that needs more thought before it goes further.',
  'Small businesses looking to replace manual processes with better systems.',
  'Past clients who need help with their next product challenge.',
];

const HOW_I_HELP = [
  {
    title: 'Product architecture',
    description:
      'Working through the product idea, the requirements, the user experience, and the technical decisions that need to come together before you build.',
  },
  {
    title: 'Building and improving products',
    description:
      "Taking a product from idea to working software, finishing a stalled build, or improving something that isn't working as it should.",
  },
  {
    title: 'Product reviews and advice',
    description:
      "An extra pair of eyes on your product, your technical decisions, or what you're planning to build next. Sometimes you need someone to help you think through the problem before you start writing code.",
  },
  {
    title: 'AI assistants and automation',
    description:
      'Building practical AI workflows and assistants that help you get work done, using the tools and systems you already have.',
  },
];

// How many projects to show before clicking "View more"
const INITIAL_WORK_COUNT = 3;

// Add as many projects as you like; the rest appear when clicking "View more work".
const PAST_WORK = [
  {
    name: 'OneCare Platform',
    tags: 'Website Redesign · UI/UX Design · SEO',
    result:
      "Redesigned OneCare's website, giving it a fresh look and improving the overall user experience. I also worked on content updates, keyword optimization, and SEO to improve the website's content and structure.",
    link: 'https://onecareplatform.co.uk/',
  },
  {
    name: 'Standard Times',
    tags: 'News Platform · Web Development',
    result:
      'Built the Standard Times news platform from the ground up, creating a digital home for their news publication.',
    link: 'https://standardtimesng.com/',
  },
  {
    name: 'InMail',
    tags: 'News Platform · Email Service Platform',
    result:
      'Built a news publication platform and an email service platform, bringing both products to life as functional digital experiences.',
    link: 'http://inmail.ng/',
  },
  {
    name: 'Confi Initiative',
    tags: 'Website Design & Development',
    result:
      'Designed and built a website for Confi Initiative, giving the organization an online presence to communicate its work and connect with its audience.',
    link: 'http://confiinitiative.com/',
  },
  {
    name: 'Mother Nature',
    tags: 'Odoo · CRM · Sales Automation',
    result:
      "Built a website using Odoo and set up the company's CRM, including its sales funnel and supporting workflows, bringing its website and sales processes together in one system.",
    link: 'https://www.mothernaturehub.com/',
  },
  {
    name: 'De Brill Learn App',
    tags: 'Mobile App Development',
    result:
      'Built the De Brill Learn mobile application, creating a digital learning experience for its users.',
    link: 'https://play.google.com/store/apps/details?id=com.debrill.learn&hl=en',
  },
  {
    name: 'Toplagy',
    tags: 'Shopify · E-commerce Development',
    result:
      'Built a custom e-commerce website for Toplagy using a Shopify theme, customizing the experience to suit the business and its needs.',
    link: 'https://www.toplagy.eu/',
  },
  {
    name: 'Sucre Logistics',
    tags: 'Website Development · AI Automation',
    result:
      'Built a website for Sucre Logistics and developed an AI-powered automation system to help streamline its operations and reduce manual work.',
    link: 'https://sucrelogistics.com/',
  },
  {
    name: 'Houses for Sale',
    tags: 'Real Estate · Web Development',
    result:
      'Built a real estate listing website, providing a platform for showcasing properties and helping users explore available houses.',
    link: 'http://housesforsale.com.ng/',
  },
  {
    name: 'TekLearn',
    tags: 'Website Design & Development',
    result:
      'Designed and built the TekLearn website, creating a digital platform for the business and its services.',
    link: 'https://teklearn.org/',
  },
  {
    name: 'Zoolka',
    result:
      'Complete store launch in 4 weeks — Full brand to Shopify store for Canadian fashion e-commerce.',
    link: '',
  },
  {
    name: 'Afriheals',
    result:
      'Complete brand identity, mobile interface, and web dashboard for a healthcare platform.',
    link: '',
  },
  {
    name: 'Phillioo Dating App',
    result:
      'Mobile app design, UI/UX, and platform strategy for a modern dating platform.',
    link: '',
  },
  {
    name: 'Modio Physical Product Lab',
    result:
      'Industrial design, hardware engineering, and product strategy for consumer hardware.',
    link: '',
  },
  {
    name: 'Monieclips',
    result: 'Web design and development for a fintech product.',
    link: '',
  },
  {
    name: 'Neurospace',
    result: 'Web design and development for a healthtech platform.',
    link: '',
  },
  {
    name: 'Hubwright',
    result: 'Web design and development for a digital platform.',
    link: '',
  },
];

// How many quotes to show before clicking "View more"
const INITIAL_QUOTES_COUNT = 1;

// Fill in real client quotes here; extra quotes appear when clicking "View more".
const KIND_WORDS = [
  {
    quote: '[Client quote placeholder 1 — replace with a short quote from a real client.]',
    author: '[Client Name, Role]',
  },
  {
    quote: '[Client quote placeholder 2 — replace with a short quote from a real client.]',
    author: '[Client Name, Role]',
  },
];

// =============================================================================
// COMPONENT
// =============================================================================

const Work = () => {
  const [showAllWork, setShowAllWork] = useState(false);
  const [showAllQuotes, setShowAllQuotes] = useState(false);

  useSEO({
    title: 'Work with Thosyn Pax — Product Architect & UX Engineer',
    description:
      "I help founders build products that work. Product architecture, building and improving products, product reviews, and AI assistants and automation.",
  });

  const visibleWork = showAllWork ? PAST_WORK : PAST_WORK.slice(0, INITIAL_WORK_COUNT);
  const visibleQuotes = showAllQuotes ? KIND_WORDS : KIND_WORDS.slice(0, INITIAL_QUOTES_COUNT);

  return (
    <main className="work-page">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        .work-page {
          width: 100%;
          padding: 1.5rem 1.25rem 5rem;
          font-family: 'Space Mono', monospace;
          color: var(--text-color);
        }

        .work-layout {
          max-width: 1140px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        /* Right column: Photo (first on mobile, sticky right on desktop) */
        .work-aside {
          order: -1;
        }

        .work-photo-frame {
          width: 100%;
          max-width: 320px;
          aspect-ratio: 4 / 5;
          border-radius: 10px;
          overflow: hidden;
          background: var(--card-bg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .work-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .work-photo-placeholder {
          font-size: 0.85rem;
          color: var(--brief-text);
          text-align: center;
          padding: 1.5rem;
          line-height: 1.5;
        }

        /* Left column: Scrolling content */
        .work-content {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
          min-width: 0;
        }

        .work-eyebrow {
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--link-color);
          margin: 0 0 1.1rem 0;
        }

        /* Hero */
        .work-hero {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .work-h1 {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.75rem, 4.2vw, 2.5rem);
          font-weight: 700;
          line-height: 1.22;
          color: var(--header-color);
          margin: 0;
          letter-spacing: -0.02em;
        }

        .work-sub {
          font-family: 'Inter', sans-serif;
          font-size: 1.05rem;
          line-height: 1.65;
          color: var(--brief-text);
          margin: 0;
          max-width: 54ch;
        }

        .work-cta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.25rem;
          margin-top: 0.25rem;
        }

        .work-btn {
          display: inline-block;
          padding: 0.75rem 1.35rem;
          background-color: var(--link-color);
          color: var(--bg-color);
          border: 1px solid var(--link-color);
          border-radius: 6px;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .work-btn:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }

        .work-toggle-btn {
          margin-top: 1.25rem;
          padding: 0;
          background: transparent;
          color: var(--link-color);
          border: none;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .work-toggle-btn:hover {
          color: var(--text-color);
        }

        .work-btn:focus-visible,
        .work-toggle-btn:focus-visible,
        .work-inline-link:focus-visible,
        .work-project-link:focus-visible {
          outline: 2px solid var(--link-color);
          outline-offset: 3px;
        }

        .work-inline-link {
          color: var(--link-color);
          text-decoration: underline;
          text-underline-offset: 3px;
          font-size: 0.95rem;
        }

        .work-inline-link:hover {
          color: var(--text-color);
        }

        /* Who I help */
        .work-bullets {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .work-bullets li {
          position: relative;
          padding-left: 1.35rem;
          font-family: 'Inter', sans-serif;
          font-size: 1.02rem;
          line-height: 1.6;
          color: var(--text-color);
        }

        .work-bullets li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--link-color);
          font-family: 'Space Mono', monospace;
        }

        /* How I can help */
        .work-help-list {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }

        .work-help-title {
          font-family: 'Space Mono', monospace;
          font-size: 1rem;
          font-weight: 700;
          color: var(--header-color);
          margin: 0 0 0.25rem 0;
        }

        .work-help-desc {
          font-family: 'Inter', sans-serif;
          font-size: 0.98rem;
          line-height: 1.6;
          color: var(--brief-text);
          margin: 0;
          max-width: 56ch;
        }

        /* Past work (brief typographic list) */
        .work-projects {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .work-project-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .work-project-link {
          font-family: 'Space Mono', monospace;
          font-size: 1rem;
          font-weight: 700;
          color: var(--link-color);
          text-decoration: underline;
          text-underline-offset: 3px;
          align-self: flex-start;
        }

        .work-project-link:hover {
          color: var(--text-color);
        }

        .work-project-title {
          font-family: 'Space Mono', monospace;
          font-size: 1rem;
          font-weight: 700;
          color: var(--header-color);
        }

        .work-project-tags {
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          color: var(--brief-text);
          margin: 0.1rem 0 0.15rem 0;
        }

        .work-project-result {
          font-family: 'Inter', sans-serif;
          font-size: 0.96rem;
          line-height: 1.55;
          color: var(--brief-text);
          margin: 0;
          max-width: 56ch;
        }

        /* Kind words */
        .work-quotes {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .work-quote {
          margin: 0;
          padding-left: 1.15rem;
          border-left: 2px solid var(--link-color);
        }

        .work-quote p {
          font-family: 'Inter', sans-serif;
          font-size: 1.02rem;
          line-height: 1.65;
          color: var(--text-color);
          margin: 0 0 0.45rem 0;
          max-width: 54ch;
        }

        .work-quote cite {
          font-family: 'Space Mono', monospace;
          font-size: 0.82rem;
          font-style: normal;
          color: var(--brief-text);
        }

        /* Closing */
        .work-closing-text {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.15rem, 2.8vw, 1.38rem);
          font-weight: 700;
          line-height: 1.45;
          color: var(--header-color);
          margin: 0 0 1.25rem 0;
          max-width: 40ch;
        }

        /* Desktop split layout: content left, sticky larger photo right */
        @media (min-width: 860px) {
          .work-page {
            padding: 3rem 2rem 6rem;
          }

          .work-layout {
            grid-template-columns: minmax(0, 1fr) 420px;
            gap: 4.5rem;
          }

          .work-aside {
            order: 1;
            position: sticky;
            top: 3rem;
          }

          .work-photo-frame {
            max-width: 100%;
          }

          .work-content {
            gap: 4.25rem;
          }
        }
      `}</style>

      <div className="work-layout">
        {/* LEFT COLUMN: SCROLLING CONTENT */}
        <div className="work-content">
          {/* 1. HERO */}
          <section className="work-hero" aria-labelledby="work-hero-heading">
            <h1 id="work-hero-heading" className="work-h1">
              I help founders build products that work.
            </h1>

            <p className="work-sub">
              I'm a Product Architect and UX Engineer. I work with founders and small teams to figure out what they're building, how it should work, and how to get it there.
            </p>

            <p className="work-sub">
              I take on a few projects alongside my work at PASTE.
            </p>

            <div className="work-cta-row">
              <a href={BOOKING_LINK} className="work-btn">
                Book a Call
              </a>
            </div>
          </section>

          {/* 2. WHO I WORK WITH */}
          <section aria-labelledby="who-i-help-heading">
            <h2 id="who-i-help-heading" className="work-eyebrow">
              Who I work with
            </h2>
            <ul className="work-bullets">
              {WHO_I_HELP.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 3. WHAT I CAN HELP WITH */}
          <section aria-labelledby="how-i-help-heading">
            <h2 id="how-i-help-heading" className="work-eyebrow">
              What I can help with
            </h2>
            <div className="work-help-list">
              {HOW_I_HELP.map((item) => (
                <div key={item.title}>
                  <h3 className="work-help-title">{item.title}</h3>
                  <p className="work-help-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. SELECTED WORK */}
          <section aria-labelledby="past-work-heading">
            <h2 id="past-work-heading" className="work-eyebrow">
              Selected work
            </h2>
            <p className="work-sub" style={{ marginBottom: '1.5rem' }}>
              A few projects I've worked on, the problems we were trying to solve, and what came out of them.
            </p>
            <ul className="work-projects">
              {visibleWork.map((project) => (
                <li key={project.name} className="work-project-item">
                  {project.link ? (
                    <a
                      href={project.link}
                      className="work-project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name} ↗
                    </a>
                  ) : (
                    <span className="work-project-title">{project.name}</span>
                  )}
                  {project.tags && <p className="work-project-tags">{project.tags}</p>}
                  <p className="work-project-result">{project.result}</p>
                </li>
              ))}
            </ul>
            {PAST_WORK.length > INITIAL_WORK_COUNT && (
              <button
                type="button"
                className="work-toggle-btn"
                aria-expanded={showAllWork}
                onClick={() => setShowAllWork((prev) => !prev)}
              >
                {showAllWork ? 'View less work' : 'View more work'}
              </button>
            )}
          </section>

          {/* 5. TESTIMONIALS */}
          <section aria-labelledby="kind-words-heading">
            <h2 id="kind-words-heading" className="work-eyebrow">
              A few words from people I've worked with
            </h2>
            <div className="work-quotes">
              {visibleQuotes.map((item, idx) => (
                <blockquote key={idx} className="work-quote">
                  <p>{item.quote}</p>
                  <cite>— {item.author}</cite>
                </blockquote>
              ))}
            </div>
            {KIND_WORDS.length > INITIAL_QUOTES_COUNT && (
              <button
                type="button"
                className="work-toggle-btn"
                aria-expanded={showAllQuotes}
                onClick={() => setShowAllQuotes((prev) => !prev)}
              >
                {showAllQuotes ? 'View less testimonials' : 'View more testimonials'}
              </button>
            )}
          </section>

          {/* 6. CLOSING */}
          <section aria-labelledby="closing-heading">
            <h2 id="closing-heading" className="work-eyebrow">
              Available for a few projects
            </h2>
            <p className="work-sub" style={{ marginBottom: '0.85rem' }}>
              I'm focused on my work at PASTE, but I still take on a small number of projects when there's a good fit.
            </p>
            <p className="work-sub" style={{ marginBottom: '1.35rem' }}>
              If you're working on something and think I could help, let's talk.
            </p>
            <div className="work-cta-row">
              <a href={BOOKING_LINK} className="work-btn">
                Book a Call
              </a>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: STATIC / STICKY PHOTO */}
        <aside className="work-aside" aria-label="Portrait">
          <div className="work-photo-frame">
            {HERO_PHOTO ? (
              <img src={HERO_PHOTO} alt="Thosyn Pax" className="work-photo" />
            ) : (
              <span className="work-photo-placeholder">
                Your photo goes here
              </span>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Work;
