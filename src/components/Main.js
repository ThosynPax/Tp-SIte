import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import '../App.css';
import useSEO from '../hooks/useSEO';

// Single source for the homepage hero portrait — swap this constant to change the image.
const HERO_PORTRAIT_SRC = '/tp-black.png';

const Main = ({ theme }) => {
  useSEO({
    title: 'Thosyn Pax — Product Architect, Tech Educator, and Founder',
    description: 'Trained over 5,000 people across Africa, from complete beginners to working professionals, in product thinking, tech careers, and building real things.',
  });

  const addRef = (url) => {
    return url.includes("?")
      ? `${url}&ref=thosynpax.com`
      : `${url}?ref=thosynpax.com`;
  };

  const imageSrc = theme?.toLowerCase() === 'dark' ? '/tp-black.png' : '/tp-light.png';
  const [imgLoaded, setImgLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);



  // Preload both variants so they're cached regardless of theme
  useEffect(() => {
    ['/tp-black.png', '/tp-light.png'].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const scrollToIntro = () => {
    const el = document.getElementById('homepage-intro');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="site-body" style={{ marginTop: 0, paddingTop: 0 }}>
      <style>{`
        @keyframes skeletonPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .tp-split-hero {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
          width: 100%;
          height: clamp(480px, calc(100vh - 80px), 660px);
          min-height: 480px;
          max-height: 660px;
          background-color: #111111;
          overflow: hidden;
        }
        .tp-split-hero-left {
          background-color: #111111;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: clamp(2.5rem, 4.5vw, 3.5rem) clamp(2rem, 5.5vw, 5rem);
          box-sizing: border-box;
        }
        .tp-split-hero-top {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
        }
        .tp-split-hero-title {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.9rem, 3.4vw, 3.05rem);
          font-weight: 700;
          line-height: 1.16;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0 0 1.75rem 0;
          max-width: 18ch;
        }
        .tp-split-hero-btn {
          display: inline-block;
          background-color: #ffffff;
          color: #111111;
          border: none;
          border-radius: 9999px;
          padding: 0.85rem 2.1rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .tp-split-hero-btn:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }
        .tp-split-hero-btn:focus-visible,
        .tp-split-hero-link:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 4px;
        }
        .tp-split-hero-contact {
          margin: 1.35rem 0 0 0;
          font-family: 'Space Mono', monospace;
          font-size: 0.84rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
          max-width: 44ch;
        }
        .tp-split-hero-link {
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .tp-split-hero-link:hover {
          opacity: 0.82;
        }
        .tp-split-hero-right {
          position: relative;
          width: 100%;
          height: 100%;
          background-color: #111111;
          overflow: hidden;
        }
        .tp-split-hero-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: 50% 10%;
        }
        @media (max-width: 900px) {
          .tp-split-hero {
            grid-template-columns: 1fr;
            height: auto;
            min-height: 0;
            max-height: none;
          }
          .tp-split-hero-left {
            min-height: calc(100vh - 96px);
            min-height: calc(100svh - 96px);
            justify-content: center;
            padding: 3rem 1.5rem 2.75rem;
          }
          .tp-split-hero-title {
            font-size: clamp(1.65rem, 6.5vw, 2.25rem);
            margin-bottom: 1.5rem;
          }
          .tp-split-hero-contact {
            margin-top: 2.25rem;
          }
          .tp-split-hero-right {
            min-height: 0;
            height: 420px;
          }
          .tp-split-hero-img {
            position: static;
            object-position: 50% 18%;
          }
        }
        .tp-below-hero-intro {
          width: 100%;
          background-color: #111111;
          color: #ffffff;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }
        .tp-below-hero-intro-inner {
          max-width: 1140px;
          margin: 0 auto;
          padding: clamp(4rem, 9vw, 7.5rem) clamp(1.5rem, 5.5vw, 5rem);
          text-align: left;
          box-sizing: border-box;
        }
        .tp-below-hero-copy {
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.25rem, 2.5vw, 2.05rem);
          line-height: 1.5;
          font-weight: 400;
          color: #ffffff;
          margin: 0 0 2rem 0;
          max-width: 44ch;
        }
        .tp-below-hero-link {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: clamp(1rem, 1.3vw, 1.12rem);
          font-weight: 500;
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 5px;
          transition: opacity 0.2s ease;
        }
        .tp-below-hero-link:hover {
          opacity: 0.78;
        }
        .tp-below-hero-link:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 4px;
        }
        .tp-three-cards-section {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 3.5rem clamp(1.25rem, 4vw, 3.5rem) 1rem;
          box-sizing: border-box;
        }
        .tp-three-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1.65fr 1fr;
          gap: 1rem;
          align-items: stretch;
          perspective: 900px;
        }
        .tp-three-card-motion {
          height: 100%;
          display: flex;
          transform-style: preserve-3d;
        }
        .tp-three-card {
          width: 100%;
          min-height: 430px;
          background-color: #f4f4f5;
          color: var(--text-color);
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 16px;
          padding: 2.25rem 2rem;
          font-family: 'Space Mono', monospace;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.75rem;
          text-decoration: none;
          box-sizing: border-box;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .theme-dark .tp-three-card {
          background-color: #141414;
          border-color: rgba(255, 255, 255, 0.06);
        }
        .tp-three-card-link:hover {
          background-color: #ebebed;
        }
        .theme-dark .tp-three-card-link:hover {
          background-color: #1a1a1a;
        }
        .tp-three-card-link:focus-visible {
          outline: 2px solid var(--text-color);
          outline-offset: 4px;
        }
        .tp-three-card-title {
          margin: 0 0 0.75rem 0;
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.15rem, 1.7vw, 1.4rem);
          font-weight: 700;
          line-height: 1.3;
          color: var(--header-color);
        }
        .tp-three-card-desc {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--brief-text);
        }
        .tp-stack-icons {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.55rem;
          width: 100%;
        }
        .tp-stack-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.75rem 0.35rem;
          border-radius: 10px;
          background-color: rgba(0, 0, 0, 0.045);
          color: var(--text-color);
          font-size: 0.65rem;
          text-align: center;
          line-height: 1.2;
        }
        .theme-dark .tp-stack-tile {
          background-color: rgba(255, 255, 255, 0.055);
        }
        .tp-product-rows {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
          margin-top: 0.5rem;
        }
        .tp-product-row {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem 1.1rem;
          border-radius: 12px;
          background-color: rgba(0, 0, 0, 0.04);
        }
        .theme-dark .tp-product-row {
          background-color: rgba(255, 255, 255, 0.045);
        }
        .tp-product-icon {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background-color: rgba(0, 0, 0, 0.06);
          color: var(--text-color);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .theme-dark .tp-product-icon {
          background-color: rgba(255, 255, 255, 0.08);
        }
        .tp-product-name {
          margin: 0 0 0.25rem 0;
          font-size: 0.98rem;
          font-weight: 700;
          color: var(--header-color);
        }
        .tp-product-desc {
          margin: 0;
          font-size: 0.85rem;
          line-height: 1.5;
          color: var(--brief-text);
        }
        .tp-workshop-board {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
          padding: 0.75rem;
          border-radius: 12px;
          background-color: rgba(0, 0, 0, 0.04);
          font-size: 0.68rem;
          color: var(--text-color);
        }
        .theme-dark .tp-workshop-board {
          background-color: rgba(255, 255, 255, 0.04);
        }
        .tp-wb-card {
          border-radius: 8px;
          padding: 0.6rem;
          background-color: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .theme-dark .tp-wb-card {
          background-color: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.08);
        }
        .tp-wb-sticky {
          grid-column: 1 / -1;
        }
        .tp-wb-label {
          font-weight: 700;
          font-size: 0.64rem;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          opacity: 0.75;
        }
        .tp-wb-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.25rem;
          font-size: 0.66rem;
          font-weight: 600;
        }
        .tp-wb-node {
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          background-color: rgba(0, 0, 0, 0.07);
        }
        .theme-dark .tp-wb-node {
          background-color: rgba(255, 255, 255, 0.1);
        }
        .tp-wb-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.62rem;
        }
        .tp-wb-table th,
        .tp-wb-table td {
          text-align: left;
          padding: 0.15rem 0.25rem;
          border-bottom: 1px solid rgba(128, 128, 128, 0.25);
        }
        .tp-wb-wireframe {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .tp-wb-wf-bar {
          height: 6px;
          width: 65%;
          border-radius: 3px;
          background-color: currentColor;
          opacity: 0.28;
        }
        .tp-wb-wf-blocks {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.25rem;
        }
        .tp-wb-wf-box {
          height: 22px;
          border-radius: 4px;
          border: 1px solid currentColor;
          opacity: 0.32;
        }
        @media (max-width: 900px) {
          .tp-three-cards-grid {
            grid-template-columns: 1fr;
          }
          .tp-three-card {
            min-height: 0;
            padding: 1.75rem 1.4rem;
          }
        }
        .wrapper { 
          padding: 0; 
          font-family: 'Space Mono', monospace;
        }
        .content-section { margin-bottom: 2rem; }
        .brief-content { margin-bottom: 2.5rem; }
        h2.roles-grid { 
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.45rem, 2.5vw, 1.9rem); 
          margin-bottom: 1rem; 
          font-weight: 700; 
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--header-color);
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
        .tp-pill-btn {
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
        .tp-pill-btn:hover {
          opacity: 0.82;
        }
        .tp-polaroid-frame {
          background: var(--bg-color);
          border: 3px solid var(--text-color);
          border-radius: 12px;
          padding: 12px;
          box-shadow: 5px 5px 0px var(--text-color), 0 20px 40px rgba(0, 0, 0, 0.15);
          transform: rotate(1.5deg);
        }
        .tp-polaroid-frame img {
          border-radius: 6px;
        }
        .intro p {
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 0;
        }
        ul { 
          margin: 0.5rem 0 0 0;
          padding-left: 1rem;
        }
        ul li { 
          margin-bottom: 0.8rem; 
          line-height: 1.6; 
          font-size: 1.05rem;
          padding: 0;
          color: var(--text-color);
        }
        .styled-p, .contact-links p {
          line-height: 1.6;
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



        .pocit-quote {
          margin: 1.25rem 0 0 0;
          padding: 0.35rem 0 0.35rem 1rem;
          border-left: 2px solid var(--link-color);
        }
        .pocit-quote p {
          font-family: 'Space Mono', monospace;
          font-size: 0.92rem;
          line-height: 1.5;
          color: var(--text-color);
          margin: 0 0 0.3rem 0;
          font-style: italic;
        }
        .pocit-quote cite {
          display: block;
          font-family: 'Space Mono', monospace;
          font-size: 0.82rem;
          color: var(--brief-text);
          font-style: normal;
        }
        
        @media (max-width: 768px) {
          h2.roles-grid { 
            font-size: 1.5rem; 
            margin-bottom: 0.8rem;
          }
          .intro-title { 
            font-size: 1.7rem; 
            margin-bottom: 0.6rem;
          }
          .intro p {
            font-size: 1.05rem;
          }
          ul li { 
            font-size: 1rem;
            margin-bottom: 0.7rem;
            line-height: 1.5;
          }

          .wrapper { 
            padding: 0.8rem; 
          }
          .brief-content { 
            margin-bottom: 2rem; 
          }
          .full-width-black {
            margin-top: 0;
          }
          ul {
            padding-left: 0.8rem;
          }
        }
        
        @media (max-width: 480px) {
          .intro-title { 
            font-size: 1.5rem; 
          }
          h2.roles-grid { 
            font-size: 1.3rem; 
          }
          .topic-title-text {
            font-size: 0.98rem;
          }
          .wrapper { 
            padding: 0.6rem; 
          }
          .brief-content { 
            margin-bottom: 1.8rem; 
          }
          ul li { 
            margin-bottom: 0.6rem;
          }
        }
      `}</style>

      {/* ── SPLIT HERO ── */}
      <section className="tp-split-hero" aria-label="Introduction">
        <div className="tp-split-hero-left">
          <div className="tp-split-hero-top">
            <h1 className="tp-split-hero-title">
              I build tech products and teach people how to build their own.
            </h1>
            <button
              type="button"
              className="tp-split-hero-btn"
              onClick={scrollToIntro}
            >
              Start here
            </button>
            <p className="tp-split-hero-contact">
              Fastest way to reach me is{' '}
              <a
                href="https://instagram.com/thosynpax"
                target="_blank"
                rel="noopener noreferrer"
                className="tp-split-hero-link"
              >
                Instagram
              </a>{' '}
              and{' '}
              <a href="mailto:me@thosynpax.com" className="tp-split-hero-link">
                email
              </a>
            </p>
          </div>
        </div>

        <div className="tp-split-hero-right">
          <img
            src={HERO_PORTRAIT_SRC}
            alt="Thosyn Pax"
            className="tp-split-hero-img"
            loading="eager"
            fetchpriority="high"
          />
        </div>
      </section>

      {/* ── BELOW-HERO INTRO ── */}
      <section id="homepage-intro" className="tp-below-hero-intro" aria-label="About intro">
        <div className="tp-below-hero-intro-inner">
          <p className="tp-below-hero-copy">
            I build digital products, teach people technical skills, and help them grow careers in technology. I also work with businesses and founders to turn ideas into practical products.
          </p>
          <Link to="/about" className="tp-below-hero-link">
            Learn more
          </Link>
        </div>
      </section>

      {/* ── THREE-CARD SECTION ── */}
      <section className="tp-three-cards-section" aria-label="Highlights">
        <div className="tp-three-cards-grid">
          <motion.div
            className="tp-three-card-motion"
            whileHover={
              canHover && !shouldReduceMotion
                ? { y: -5, rotateX: 2.5, rotateY: 2.5, scale: 1.01 }
                : undefined
            }
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <Link to="/work" className="tp-three-card tp-three-card-link">
              <div>
                <h2 className="tp-three-card-title">Build with me</h2>
                <p className="tp-three-card-desc">
                  I help founders and small teams turn ideas into working products.
                </p>
              </div>

              <div className="tp-stack-icons" aria-label="Tools">
                <div className="tp-stack-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
                  </svg>
                  <span>React</span>
                </div>
                <div className="tp-stack-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </div>
                <div className="tp-stack-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 3L22 20H2L12 3Z" />
                  </svg>
                  <span>Vercel</span>
                </div>
                <div className="tp-stack-tile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3L4 20h3.5l4.5-9.5L16.5 20H20L12 3z" />
                    <path d="M8.5 15.5h7" />
                  </svg>
                  <span>Antigravity</span>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            className="tp-three-card-motion"
            whileHover={
              canHover && !shouldReduceMotion
                ? { y: -5, rotateX: 2.5, scale: 1.01 }
                : undefined
            }
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className="tp-three-card">
              <h2 className="tp-three-card-title">Products I&apos;ve built</h2>
              <div className="tp-product-rows">
                <div className="tp-product-row">
                  <div className="tp-product-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="8" y="2" width="8" height="4" rx="1" />
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="tp-product-name">Karpture</h3>
                    <p className="tp-product-desc">Save and find what you copy.</p>
                  </div>
                </div>

                <div className="tp-product-row">
                  <div className="tp-product-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="tp-product-name">ReMake</h3>
                    <p className="tp-product-desc">Funding and free resources for builders.</p>
                  </div>
                </div>

                <div className="tp-product-row">
                  <div className="tp-product-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="tp-product-name">PASTE</h3>
                    <p className="tp-product-desc">Practical tech training.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="tp-three-card-motion"
            whileHover={
              canHover && !shouldReduceMotion
                ? { y: -5, rotateX: 2.5, rotateY: -2.5, scale: 1.01 }
                : undefined
            }
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <a
              href="https://www.withpaste.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="tp-three-card tp-three-card-link"
            >
              <div>
                <h2 className="tp-three-card-title">Learn with me</h2>
                <p className="tp-three-card-desc">
                  Practice real tech skills at PASTE.
                </p>
              </div>

              <div className="tp-workshop-board" aria-hidden="true">
                <div className="tp-wb-card tp-wb-sticky">
                  <span className="tp-wb-label">Business Analysis</span>
                  <div className="tp-wb-flow">
                    <span className="tp-wb-node">Need</span>
                    <span>→</span>
                    <span className="tp-wb-node">Spec</span>
                    <span>→</span>
                    <span className="tp-wb-node">Ship</span>
                  </div>
                </div>

                <div className="tp-wb-card">
                  <span className="tp-wb-label">SQL</span>
                  <table className="tp-wb-table">
                    <thead>
                      <tr>
                        <th>id</th>
                        <th>role</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>PM</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>Dev</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="tp-wb-card">
                  <span className="tp-wb-label">UI/UX</span>
                  <div className="tp-wb-wireframe">
                    <div className="tp-wb-wf-bar" />
                    <div className="tp-wb-wf-blocks">
                      <div className="tp-wb-wf-box" />
                      <div className="tp-wb-wf-box" />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      <div className="wrapper" style={{ paddingTop: '3.5rem' }}>
        <div className="full-width-black">
          <div className="black-section" style={{ background: 'transparent' }}>
            <section className="content-section container" style={{ maxWidth: "760px", margin: "0 auto", textAlign: "left" }}>

              {/* PROFILE PICTURE */}
              <div className="tp-polaroid-frame" style={{ marginTop: "3rem", textAlign: "center", marginBottom: "2.5rem" }}>
                {/* Skeleton shown while image loads */}
                {!imgLoaded && (
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "16/9",
                      background: theme?.toLowerCase() === 'dark'
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(0,0,0,0.06)",
                      borderRadius: "8px",
                      animation: "skeletonPulse 1.5s ease-in-out infinite",
                    }}
                  />
                )}
                <img src={imageSrc}
                  alt="Thosyn Pax"
                  fetchpriority="high"
                  loading="eager"
                  onLoad={() => setImgLoaded(true)}
                  style={{
                    display: imgLoaded ? "inline-block" : "none",
                    width: "100%",
                    maxWidth: "100%",
                    opacity: imgLoaded ? 1 : 0,
                    transition: "opacity 0.4s ease",
                  }}
                />
              </div>

              {/* TEACHING & FACILITATION */}
              <div style={{ marginTop: "3.5rem" }}>
                <span className="tp-section-label">&#123; Teaching &amp; Facilitation &#125;</span>
                <h2 className="roles-grid">Teaching & Facilitation</h2>
                <p className="styled-p" style={{ marginTop: "0.75rem" }}>
                  I have been teaching practical tech skills since 2022. What I care about is making sure people leave the room with actionable capability—not just theory. Whether working with founders, engineering teams, or students, my sessions focus on practical execution, clarity, and sustainable technical decisions.
                </p>
                <p className="styled-p" style={{ marginTop: "1rem" }}>
                  Available for guest lectures, workshops, developer community talks, and corporate training. Reach out at <a href="mailto:thosynpax@gmail.com?subject=Teaching%20%26%20Facilitation%20Inquiry" className="brand-link">thosynpax@gmail.com</a> or <a href="mailto:me@thosynpax.com?subject=Teaching%20%26%20Facilitation%20Inquiry" className="brand-link">me@thosynpax.com</a>.
                </p>
              </div>

              {/* RECENT ROLES & IMPACT */}
              <div style={{ marginTop: "4rem" }}>
                <span className="tp-section-label">&#123; Recent Roles &amp; Impact &#125;</span>
                <h2 className="roles-grid">Recent Roles & Impact</h2>
                <ul>
                  <li>
                    Since 2022, over 5,000 people, from complete beginners to working professionals, have gone through my teaching programmes, learning product thinking, practical tech skills, and how to build careers that travel.
                  </li>
                  <li>
                    I founded <a href={addRef("https://www.withpaste.com/")} target="_blank" rel="noopener noreferrer" className="brand-link">PASTE</a>, an applied tech education ecosystem where people learn by building, collaborating, and shipping real-world products. It is where my work on the Business of Learning lives.
                  </li>
                  <li>
                    I lead <a href={addRef("https://afribreath.com")} target="_blank" rel="noopener noreferrer" className="brand-link">Afribreath</a>, a global digital infrastructure firm powering the digital frontier. We provision high-scale IT services, systems analysis, and elite talent pipelines for international partners.
                  </li>
                  <li>
                    I run <Link to="/lab" className="brand-link">The Product Lab</Link>, our product studio, where I design and build practical tools and learning products for PASTE and other founders.
                  </li>
                  <li>
                    I co-founded <a href={addRef("https://www.inmail.ng/")} target="_blank" rel="noopener noreferrer" className="brand-link">InFlect Innovations</a> to support new tech ideas.
                  </li>
                  <li>
                    Freelancer and operator since 2015, transitioning from running a digital agency into full-time product architecture and tech education.
                  </li>
                </ul>
              </div>

              {/* THE LAB */}
              <div style={{ marginTop: "4rem" }}>
                <span className="tp-section-label">&#123; The Lab &#125;</span>
                <h2 className="roles-grid">The Lab</h2>

                <p className="styled-p" style={{ marginTop: "1rem" }}>
                  Welcome to <strong>The Product Lab</strong>. I'm documenting the journey of building learning products, high-scale tech systems and global careers: the Business of Learning, in public.
                </p>
                <p className="styled-p" style={{ marginTop: "1rem" }}>
                  Through The Product Lab, I'm studying venture capital and exploring how early-stage founders turn customer evidence into a case for funding.
                </p>
                <p style={{ marginTop: "1.5rem" }}>
                  <Link to="/lab" className="tp-pill-btn">Enter The Lab →</Link>
                </p>
              </div>

              {/* WRITING */}
              <div className="brief-content" id="writing">
                <span className="tp-section-label">&#123; Writing &#125;</span>
                <h2 className="roles-grid">Writing</h2>

                <p className="styled-p">
                  I write under <a href="https://trail.thosynpax.com/?ref=thosynpax.com" target="_blank" rel="noopener noreferrer" className="brand-link">Pax Trail</a>, sharing my thoughts and perspectives.
                </p>
                <p className="styled-p" style={{ marginTop: "1rem" }}>
                  I also write <a href="https://trail.thosynpax.com/categories/Letter-from-Pax/" target="_blank" rel="noopener noreferrer" className="brand-link">Letters from Pax</a> once a month, sharing what I'm working on and figuring out as I go.
                </p>
                <p className="styled-p" style={{ marginTop: "1rem" }}>
                  The <a href="https://thosynpax.com/unstill-soul" target="_blank" rel="noopener noreferrer" className="brand-link">Unstill Soul 🌿</a> is where I write down the thoughts that come to me at random.
                </p>
              </div>

              {/* PUBLICATIONS */}
              <div className="brief-content">
                <span className="tp-section-label">&#123; Publications &#125;</span>
                <h2 className="roles-grid">Publications</h2>

                <ul>
                  <li>
                    “Tech Jobstorming: How to Build a Professional Network in the Tech Industry”, published on <a href={addRef("https://peopleofcolorintech.com/articles/tech-jobstorming-how-to-build-a-professional-network-in-the-tech-industry/")} target="_blank" rel="noopener noreferrer" className="brand-link">POCIT (People of Color in Tech)</a>.
                  </li>
                  <li>
                    “Adapting to the Rise of No-Code Platforms in Nigeria”, published on <a href={addRef("https://medium.com/design-bootcamp/adapting-to-the-rise-of-no-code-platforms-in-nigeria-2cfb51dd7409")} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                  <li>
                    “Tech Jobstorming: Navigating the Job Market and Finding Job Opportunities in Tech”, published on <a href={addRef("https://medium.com/design-bootcamp/tech-jobstorming-navigating-the-job-market-and-finding-job-opportunities-in-tech-30f6339fb155")} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                  <li>
                    “Comprehensive Software Development Learning Roadmap”, published on <a href={addRef("https://medium.com/design-bootcamp/comprehensive-software-development-learning-roadmap-47347a8b978b")} target="_blank" rel="noopener noreferrer" className="brand-link">Design Bootcamp</a>.
                  </li>
                </ul>
              </div>

              {/* MISC */}
              <div className="brief-content">
                <span className="tp-section-label">&#123; Misc &#125;</span>
                <h2 className="roles-grid">Misc</h2>

                <ul>
                  <li>
                    I'm fascinated by languages; currently learning French with plans to pick up Spanish next.
                  </li>
                  <li>
                    A few of my favorite sitcoms to rewatch include The Marvelous Mrs. Maisel, The Fresh Prince, Abbott Elementary, Georgie & Mandy's First Marriage, and A Different World (1987).
                  </li>
                </ul>
              </div>

              {/* CONTACT */}
              <div className="brief-content" id="contact">
                <span className="tp-section-label">&#123; Contact &#125;</span>
                <h2 className="roles-grid">Contact</h2>

                <p className="styled-p">
                  <strong>For teaching, guest lecturing, or workshop facilitation:</strong> please email <a href="mailto:thosynpax@gmail.com?subject=Teaching%20%26%20Facilitation%20Inquiry" className="brand-link">thosynpax@gmail.com</a> or <a href="mailto:me@thosynpax.com?subject=Teaching%20%26%20Facilitation%20Inquiry" className="brand-link">me@thosynpax.com</a>.
                </p>
                <p className="styled-p">
                  <strong>For product architecture, publications, or advisory:</strong> please email <a href="mailto:me@thosynpax.com" className="brand-link">me@thosynpax.com</a>.
                </p>
              </div>

            </section>
          </div>
        </div>
      </div >
    </main >
  );
};

export default Main;