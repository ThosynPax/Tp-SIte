import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import '../App.css';
import useSEO from '../hooks/useSEO';
import PodcastSection from './PodcastSection';
import YouTubeSection from './YouTubeSection';

const HERO_EASE = [0.22, 1, 0.36, 1];
const HERO_HEADLINE_LINES = [
  'I build tech products',
  'and teach people how to',
  'build their own.',
];
const INTRO_COPY =
  'I build digital products, teach people technical skills, and help them grow careers in technology. I also work with businesses and founders to turn ideas into practical products.';
const INTRO_WORDS = INTRO_COPY.split(' ');

function useRevealOnce(ref, threshold = 0.12) {
  const shouldReduceMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(shouldReduceMotion));

  useEffect(() => {
    if (shouldReduceMotion || revealed) {
      setRevealed(true);
      return undefined;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }

    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      setRevealed(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trigger();
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95 && rect.bottom >= 0) {
        trigger();
        observer.disconnect();
      }
    };

    window.addEventListener('scroll', checkInView, { passive: true });
    const fallbackTimer = window.setTimeout(trigger, 2800);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkInView);
      window.clearTimeout(fallbackTimer);
    };
  }, [ref, threshold, shouldReduceMotion, revealed]);

  return revealed;
}

function ScrollWord({ word, index, total, progress, reduceMotion }) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  if (reduceMotion) {
    return <span>{word}</span>;
  }

  return (
    <motion.span style={{ opacity, display: 'inline-block' }}>
      {word}
    </motion.span>
  );
}
const HERO_PORTRAIT_SRC = '/tp-black.png';

const LEFT_FAN_IMAGES = ['/leaf/build-1.jpg', '/leaf/build-2.jpg', '/leaf/build-3.jpg'];
const MID_FAN_IMAGES = [
  '/leaf/product-karpture.jpg',
  '/leaf/product-remake.jpg',
  '/leaf/product-paste.jpg',
  '/leaf/product-karpture-popup.jpg',
];
const RIGHT_FAN_IMAGES = [
  '/leaf/learn-1-logo.jpg',
  '/leaf/learn-2-home.jpg',
  '/leaf/learn-3-shop.jpg',
  '/leaf/learn-4-about.jpg',
];

const LEFT_PILLS = [
  { label: 'React', variant: 'solid', left: '2%', bottom: '6px', r: '-7deg', d: 0.0 },
  { label: 'GitHub', variant: 'line', left: '30%', bottom: '2px', r: '4deg', d: 0.09 },
  { label: 'Vercel', variant: 'pale', left: '60%', bottom: '8px', r: '-3deg', d: 0.18 },
  { label: 'Android', variant: 'solid', left: '5%', bottom: '42px', r: '6deg', d: 0.27 },
  { label: 'iOS', variant: 'line', left: '38%', bottom: '38px', r: '-9deg', d: 0.36 },
  { label: 'Figma', variant: 'pale', left: '66%', bottom: '44px', r: '8deg', d: 0.45 },
  { label: 'Node.js', variant: 'solid', left: '1%', bottom: '80px', r: '-4deg', d: 0.54 },
  { label: 'Docker', variant: 'line', left: '27%', bottom: '76px', r: '7deg', d: 0.63 },
  { label: 'Antigravity', variant: 'pale', left: '56%', bottom: '82px', r: '-6deg', d: 0.72 },
];

const RIGHT_PILLS = [
  { label: 'Product Management', variant: 'solid', left: '2%', bottom: '6px', r: '-5deg', d: 0.0 },
  { label: 'Coding', variant: 'line', left: '62%', bottom: '4px', r: '7deg', d: 0.09 },
  { label: 'Design', variant: 'pale', left: '8%', bottom: '44px', r: '6deg', d: 0.18 },
  { label: 'Cyber Security', variant: 'solid', left: '42%', bottom: '40px', r: '-4deg', d: 0.27 },
  { label: 'Data Analytics', variant: 'line', left: '3%', bottom: '82px', r: '-3deg', d: 0.36 },
  { label: 'YouTube', variant: 'pale', left: '58%', bottom: '80px', r: '-8deg', d: 0.45 },
];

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
  const pasteLogoSrc =
    theme?.toLowerCase() === 'dark'
      ? '/paste-logo-white-32d22a11.png'
      : '/paste-logo-black-1ce179e3.png';
  const [imgLoaded, setImgLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const threeCardsRef = useRef(null);
  const introRef = useRef(null);
  const cardsRevealed = useRevealOnce(threeCardsRef, 0.1);
  const { scrollYProgress: introScrollProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'center center'],
  });

  useEffect(() => {
    const root = threeCardsRef.current;
    if (!root) return undefined;

    const axes = Array.from(root.querySelectorAll('.tp-leaf-axis'));
    const pills = Array.from(root.querySelectorAll('.tp-leaf-pill'));

    const applyTime = (t) => {
      const spinDeg = `${12 + (t * 360) / 26}deg`;
      axes.forEach((axis) => axis.style.setProperty('--spin', spinDeg));
      pills.forEach((pill) => {
        const d = parseFloat(pill.dataset.delay || '0');
        const k = Math.max(0, Math.min(1, (t - 0.3 - d) / 0.8));
        const e =
          k < 0.75
            ? Math.pow(k / 0.75, 2)
            : 1 - Math.sin(((k - 0.75) / 0.25) * Math.PI) * 0.035;
        pill.style.setProperty('--y', `${-(1 - e) * 430}px`);
        pill.style.setProperty('--o', k > 0 ? '1' : '0');
      });
    };

    if (shouldReduceMotion) {
      axes.forEach((axis) => axis.style.setProperty('--spin', '12deg'));
      pills.forEach((pill) => {
        pill.style.setProperty('--y', '0px');
        pill.style.setProperty('--o', '1');
      });
      return undefined;
    }

    applyTime(0);

    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    let started = false;
    let visible = false;
    let t = 0;
    let last = null;
    let rafId = null;

    const tick = (now) => {
      if (last !== null && visible) {
        t += (now - last) / 1000;
      }
      last = now;
      if (started && visible) {
        applyTime(t);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        visible = entry.isIntersecting;
        if (entry.intersectionRatio >= 0.3) {
          started = true;
        }
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(root);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [shouldReduceMotion]);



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
        .tp-hero-line-mask {
          display: block;
          overflow: hidden;
        }
        .tp-hero-block-mobile {
          display: none;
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
          .tp-hero-lines-desktop {
            display: none;
          }
          .tp-hero-block-mobile {
            display: block;
            overflow: hidden;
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
          --leaf-fg: #0a0a0a;
          --leaf-card: #f4f4f5;
          --leaf-mut: #52525b;
          --leaf-ln: #e4e4e7;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 28px 20px;
          box-sizing: border-box;
          font-family: 'Space Mono', monospace;
          color: var(--leaf-fg);
        }
        .theme-dark .tp-three-cards-section {
          --leaf-fg: #f4f4f5;
          --leaf-card: #141414;
          --leaf-mut: #a1a1aa;
          --leaf-ln: #2a2a2a;
        }
        .tp-three-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1.65fr 1fr;
          gap: 16px;
        }
        .tp-three-card {
          background: var(--leaf-card);
          border-radius: 16px;
          height: 560px;
          padding: 24px;
          position: relative;
          overflow: hidden;
          container-type: inline-size;
          text-decoration: none;
          color: var(--leaf-fg);
          display: block;
          box-sizing: border-box;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .tp-three-card-link:hover {
          background: #ebebed;
        }
        .theme-dark .tp-three-card-link:hover {
          background: #1a1a1a;
        }
        .tp-three-card-link:focus-visible {
          outline: 2px solid var(--leaf-fg);
          outline-offset: 4px;
        }
        .tp-three-card-title {
          font-family: 'Space Mono', monospace;
          font-size: 21px;
          font-weight: 700;
          line-height: 1.3;
          margin: 0 0 8px 0;
          color: var(--leaf-fg);
        }
        .tp-three-card-desc {
          font-family: 'Space Mono', monospace;
          font-size: 12.5px;
          line-height: 1.55;
          color: var(--leaf-mut);
          margin: 0;
        }
        .tp-three-card-arrow {
          position: absolute;
          right: 20px;
          top: 22px;
          font-size: 18px;
          color: var(--leaf-mut);
        }
        .tp-leaf-stage {
          position: absolute;
          left: 0;
          right: 0;
          top: 132px;
          height: 270px;
          perspective: 1100px;
          perspective-origin: 50% 0%;
          pointer-events: none;
        }
        .tp-three-card-mid .tp-leaf-stage {
          top: 64px;
        }
        @media (min-width: 901px) {
          .tp-three-card-mid .tp-leaf-stage {
            top: 42px;
            transform: scale(0.9);
            transform-origin: 50% 0;
          }
        }
        @media (min-width: 901px) and (max-width: 1100px) {
          .tp-three-card-mid .tp-leaf-stage {
            transform: scale(0.8);
          }
        }
        .tp-leaf-axis {
          position: absolute;
          left: 50%;
          top: 46px;
          width: 0;
          height: 200px;
          transform-style: preserve-3d;
          transform: rotateX(-13deg) rotateY(var(--spin, 12deg));
        }
        .tp-leaf-blade {
          position: absolute;
          left: 0;
          top: 0;
          width: 128px;
          height: 200px;
          transform-origin: 0 50%;
          transform: rotateY(var(--a)) translateX(10px);
          transform-style: preserve-3d;
        }
        .tp-three-card-mid .tp-leaf-blade {
          width: 128px;
          height: 196px;
        }
        .tp-leaf-blade img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 9px;
          backface-visibility: hidden;
          box-shadow: 0 0 0 1px rgba(128, 128, 128, 0.35);
          display: block;
        }
        .tp-leaf-blade img.tp-leaf-bk {
          transform: rotateY(180deg);
        }
        .tp-leaf-pills {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 20px;
          height: 130px;
          pointer-events: none;
        }
        .tp-leaf-pill {
          position: absolute;
          white-space: nowrap;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          padding: 8px 13px;
          border-radius: 99px;
          border: 1px solid var(--leaf-fg);
          transform: translateY(var(--y, 0px)) rotate(var(--r));
          opacity: var(--o, 1);
          font-family: 'Space Mono', monospace;
          line-height: 1;
        }
        .tp-leaf-pill.solid {
          background: #0b0b0b;
          color: #ffffff;
          border-color: #555555;
        }
        .tp-leaf-pill.line {
          background: var(--leaf-card);
          color: var(--leaf-fg);
        }
        .tp-leaf-pill.pale {
          background: #d4d4d8;
          color: #0a0a0a;
          border-color: #d4d4d8;
        }
        .tp-leaf-rows {
          position: absolute;
          left: 20px;
          right: 20px;
          bottom: 20px;
        }
        .tp-leaf-row {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 12px 6px;
          text-decoration: none;
          color: var(--leaf-fg);
          transition: background-color 0.2s ease;
        }
        .tp-leaf-row:hover {
          background: #ebebed;
        }
        .theme-dark .tp-leaf-row:hover {
          background: #1a1a1a;
        }
        .tp-leaf-row:focus-visible {
          outline: 2px solid var(--leaf-fg);
          outline-offset: 2px;
        }
        .tp-leaf-row-body {
          flex: 1;
          min-width: 0;
        }
        .tp-leaf-row-arrow {
          flex: none;
          margin-left: auto;
          font-size: 18px;
          line-height: 1;
          color: var(--leaf-mut);
          transition: color 0.2s ease;
        }
        .tp-leaf-row:hover .tp-leaf-row-arrow,
        .tp-leaf-row:focus-visible .tp-leaf-row-arrow {
          color: var(--leaf-fg);
        }
        .tp-leaf-logo {
          width: 92px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
          border-radius: 10px;
          box-sizing: border-box;
        }
        .tp-leaf-logo img {
          max-width: 68px;
          max-height: 28px;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
        }
        .theme-light .tp-leaf-logo-remake {
          filter: brightness(0);
        }
        .tp-leaf-row-title {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          color: var(--leaf-fg);
          display: block;
        }
        .tp-leaf-row-desc {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: 12.5px;
          line-height: 1.55;
          color: var(--leaf-mut);
        }
        .tp-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        @media (max-width: 900px) {
          .tp-three-cards-grid {
            grid-template-columns: 1fr;
          }
          .tp-three-cards-section {
            padding: 16px;
          }
          .tp-three-card {
            height: 590px;
          }
          .tp-three-card.tp-three-card-mid {
            height: 640px;
          }
        }
        @media (max-width: 600px) {
          .tp-three-card-mid .tp-leaf-stage {
            top: 50px;
            transform: scale(0.85);
            transform-origin: 50% 0;
          }
        }
        @container (max-width: 300px) {
          .tp-leaf-stage {
            transform: scale(0.82);
          }
          .tp-leaf-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            align-content: flex-end;
            justify-content: center;
            height: auto;
          }
          .tp-leaf-pill {
            position: static;
            font-size: 10px;
            padding: 6px 9px;
          }
        }
        @container (max-width: 250px) {
          .tp-leaf-stage {
            transform: scale(0.68);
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
              <span className="tp-sr-only">
                I build tech products and teach people how to build their own.
              </span>
              <span className="tp-hero-lines-desktop" aria-hidden="true">
                {HERO_HEADLINE_LINES.map((line, i) => (
                  <span key={line} className="tp-hero-line-mask">
                    <motion.span
                      style={{ display: 'block' }}
                      initial={shouldReduceMotion ? false : { y: '110%' }}
                      animate={{ y: '0%' }}
                      transition={{
                        duration: 0.9,
                        delay: 0.25 + i * 0.14,
                        ease: HERO_EASE,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="tp-hero-block-mobile" aria-hidden="true">
                <motion.span
                  style={{ display: 'block' }}
                  initial={shouldReduceMotion ? false : { y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.9,
                    delay: 0.25,
                    ease: HERO_EASE,
                  }}
                >
                  I build tech products and teach people how to build their own.
                </motion.span>
              </span>
            </h1>
            <motion.button
              type="button"
              className="tp-split-hero-btn"
              onClick={scrollToIntro}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.9,
                ease: HERO_EASE,
              }}
            >
              Start here
            </motion.button>
            <motion.p
              className="tp-split-hero-contact"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 1.1,
                ease: HERO_EASE,
              }}
            >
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
            </motion.p>
          </div>
        </div>

        <div className="tp-split-hero-right">
          <motion.img
            src={HERO_PORTRAIT_SRC}
            alt="Thosyn Pax"
            className="tp-split-hero-img"
            loading="eager"
            fetchpriority="high"
            initial={shouldReduceMotion ? false : { scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 2.6,
              ease: HERO_EASE,
            }}
          />
        </div>
      </section>

      {/* ── BELOW-HERO INTRO ── */}
      <section id="homepage-intro" className="tp-below-hero-intro" aria-label="About intro">
        <div className="tp-below-hero-intro-inner">
          <p className="tp-below-hero-copy" ref={introRef}>
            <span className="tp-sr-only">{INTRO_COPY}</span>
            <span aria-hidden="true">
              {INTRO_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <ScrollWord
                    word={word}
                    index={idx}
                    total={INTRO_WORDS.length}
                    progress={introScrollProgress}
                    reduceMotion={shouldReduceMotion}
                  />
                  {idx < INTRO_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          </p>
          <Link to="/about" className="tp-below-hero-link">
            Learn more
          </Link>
        </div>
      </section>

      {/* ── THREE-CARD SECTION (LEAF FAN) ── */}
      <section className="tp-three-cards-section" ref={threeCardsRef} aria-label="Highlights">
        <div className="tp-three-cards-grid">
          <motion.div
            style={{ minWidth: 0 }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 90 }}
            animate={cardsRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 90 }}
            transition={{ duration: 0.9, delay: 0, ease: HERO_EASE }}
          >
            <Link to="/work" className="tp-three-card tp-three-card-link">
              <span className="tp-three-card-arrow" aria-hidden="true">↗</span>
              <h2 className="tp-three-card-title">Build with me</h2>
              <p className="tp-three-card-desc">
                I help founders and small teams turn ideas into working products.
              </p>
              <span className="tp-sr-only">
                Tools: React, GitHub, Vercel, Android, iOS, Figma, Node.js, Docker, Antigravity
              </span>

              <div className="tp-leaf-stage" aria-hidden="true">
                <div className="tp-leaf-axis">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const src = LEFT_FAN_IMAGES[i % LEFT_FAN_IMAGES.length];
                    return (
                      <div key={`l-blade-${i}`} className="tp-leaf-blade" style={{ '--a': `${(i * 360) / 12}deg` }}>
                        <img src={src} alt="" loading="lazy" />
                        <img className="tp-leaf-bk" src={src} alt="" loading="lazy" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="tp-leaf-pills" aria-hidden="true">
                {LEFT_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`tp-leaf-pill ${pill.variant}`}
                    data-delay={pill.d}
                    style={{
                      left: pill.left,
                      bottom: pill.bottom,
                      '--r': pill.r,
                    }}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </Link>
          </motion.div>

          <motion.div
            style={{ minWidth: 0 }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 90 }}
            animate={cardsRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 90 }}
            transition={{ duration: 0.9, delay: 0.16, ease: HERO_EASE }}
          >
            <div className="tp-three-card tp-three-card-mid">
              <h2 className="tp-three-card-title">Products I&apos;ve built</h2>

              <div className="tp-leaf-stage" aria-hidden="true">
                <div className="tp-leaf-axis">
                  {Array.from({ length: 16 }).map((_, i) => {
                    const src = MID_FAN_IMAGES[i % MID_FAN_IMAGES.length];
                    return (
                      <div key={`m-blade-${i}`} className="tp-leaf-blade" style={{ '--a': `${(i * 360) / 16}deg` }}>
                        <img src={src} alt="" loading="lazy" />
                        <img className="tp-leaf-bk" src={src} alt="" loading="lazy" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="tp-leaf-rows">
                <a
                  href="https://trykarpture.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tp-leaf-row"
                >
                  <span className="tp-leaf-logo">
                    <img
                      src="https://trykarpture.com/icons/icon128.png"
                      alt="Karpture"
                      loading="lazy"
                    />
                  </span>
                  <div className="tp-leaf-row-body">
                    <h3 className="tp-leaf-row-title">Karpture</h3>
                    <p className="tp-leaf-row-desc">Save and find what you copy.</p>
                  </div>
                  <span className="tp-leaf-row-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://remake.thosynpax.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tp-leaf-row"
                >
                  <span className="tp-leaf-logo">
                    <img
                      src="/leaf/logo-remake.png"
                      alt="ReMake"
                      className="tp-leaf-logo-remake"
                      loading="lazy"
                    />
                  </span>
                  <div className="tp-leaf-row-body">
                    <h3 className="tp-leaf-row-title">ReMake</h3>
                    <p className="tp-leaf-row-desc">Funding and free resources for builders.</p>
                  </div>
                  <span className="tp-leaf-row-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.withpaste.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tp-leaf-row"
                >
                  <span className="tp-leaf-logo">
                    <img
                      src={pasteLogoSrc}
                      alt="PASTE"
                      loading="lazy"
                    />
                  </span>
                  <div className="tp-leaf-row-body">
                    <h3 className="tp-leaf-row-title">PASTE</h3>
                    <p className="tp-leaf-row-desc">Practical tech training.</p>
                  </div>
                  <span className="tp-leaf-row-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ minWidth: 0 }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 90 }}
            animate={cardsRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 90 }}
            transition={{ duration: 0.9, delay: 0.32, ease: HERO_EASE }}
          >
            <a
              href="https://www.withpaste.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="tp-three-card tp-three-card-link"
            >
              <span className="tp-three-card-arrow" aria-hidden="true">↗</span>
              <h2 className="tp-three-card-title">Learn with me</h2>
              <p className="tp-three-card-desc">
                Practice real tech skills at PASTE.
              </p>
              <span className="tp-sr-only">
                Skills: Product Management, Coding, Design, Cyber Security, Data Analytics, YouTube
              </span>

              <div className="tp-leaf-stage" aria-hidden="true">
                <div className="tp-leaf-axis">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const src = RIGHT_FAN_IMAGES[i % RIGHT_FAN_IMAGES.length];
                    return (
                      <div key={`r-blade-${i}`} className="tp-leaf-blade" style={{ '--a': `${(i * 360) / 12}deg` }}>
                        <img src={src} alt="" loading="lazy" />
                        <img className="tp-leaf-bk" src={src} alt="" loading="lazy" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="tp-leaf-pills" aria-hidden="true">
                {RIGHT_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`tp-leaf-pill ${pill.variant}`}
                    data-delay={pill.d}
                    style={{
                      left: pill.left,
                      bottom: pill.bottom,
                      '--r': pill.r,
                    }}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      <PodcastSection />

      <YouTubeSection />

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