import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const WRITING_EASE = [0.22, 1, 0.36, 1];
const TRAIL_URL = 'https://trail.thosynpax.com/';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatCardDate(dateStr) {
  if (!dateStr) return '';
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateStr;
  const year = parseInt(match[1], 10);
  const monthIdx = parseInt(match[2], 10) - 1;
  const day = parseInt(match[3], 10);
  const month = MONTHS[monthIdx];
  if (!month) return dateStr;
  return `${day} ${month} ${year}`;
}

function useRevealOnce(ref, threshold = 0.1) {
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

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, shouldReduceMotion, revealed]);

  return revealed;
}

const WritingSection = () => {
  const [posts, setPosts] = useState([]);
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const revealed = useRevealOnce(sectionRef, 0.1);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const res = await fetch('/api/writing', { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data?.posts)) {
          setPosts(data.posts.slice(0, 6));
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    loadPosts();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const handleScrollCard = (direction) => {
    const row = rowRef.current;
    if (!row) return;
    const firstCard = row.querySelector('.tp-writing-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : 340;
    if (typeof row.scrollBy === 'function') {
      row.scrollBy({
        left: direction * step,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      className="tp-writing-section"
      ref={sectionRef}
      aria-label="Notes from Pax Trail"
    >
      <style>{`
        .tp-writing-section {
          width: 100%;
          background: #050505;
          color: #ffffff;
          overflow: hidden;
          padding: 72px 20px 88px;
          box-sizing: border-box;
        }
        .tp-writing-inner {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }
        .tp-writing-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 36px;
        }
        .tp-writing-headline {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: 46px;
          font-weight: 600 !important;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0;
          color: #ffffff;
          text-align: left;
        }
        .tp-writing-headline-sub {
          display: block;
          color: #62626a;
        }
        .tp-writing-arrows {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .tp-writing-arrow {
          width: 42px;
          height: 42px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-family: 'Space Mono', monospace;
          font-size: 16px;
          line-height: 1;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .tp-writing-arrow-prev {
          background: transparent;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.45);
        }
        .tp-writing-arrow-next {
          background: #ffffff;
          color: #050505;
          border: 1px solid #ffffff;
        }
        .tp-writing-arrow:hover {
          opacity: 0.85;
        }
        .tp-writing-arrow:focus-visible,
        .tp-writing-card:focus-visible,
        .tp-writing-more:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 4px;
        }
        .tp-writing-row {
          display: flex;
          gap: 18px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding: 8px 2px 12px;
        }
        .tp-writing-row::-webkit-scrollbar {
          display: none;
        }
        .tp-writing-card {
          position: relative;
          flex: none;
          width: 340px;
          height: 372px;
          border-radius: 6px;
          padding: 26px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          overflow: hidden;
          border: none;
          box-shadow: none;
          scroll-snap-align: start;
          text-decoration: none;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tp-writing-card:hover {
          transform: translateY(-5px);
        }
        .tp-writing-card.no-motion {
          transition: none;
        }
        .tp-writing-card.no-motion:hover {
          transform: none;
        }
        .tp-writing-poster-0 {
          background: #eee9dc;
          color: #111111;
        }
        .tp-writing-poster-1 {
          background: #474d2b;
          color: #f4f1e4;
        }
        .tp-writing-poster-2 {
          background: #d9532c;
          color: #111111;
        }
        .tp-writing-date {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 400;
          line-height: 1.3;
          color: inherit;
          margin: 0;
        }
        .tp-writing-title {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: 52px;
          font-weight: 600 !important;
          line-height: 0.98;
          letter-spacing: -0.045em;
          color: inherit;
          margin: 26px 0 0 0;
          max-width: 100%;
          overflow-wrap: break-word;
          word-break: break-word;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .tp-writing-read {
          margin-top: auto;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.2;
          color: inherit;
        }
        .tp-writing-footer {
          display: flex;
          justify-content: center;
          margin-top: 34px;
        }
        .tp-writing-more {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 22px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.55);
          color: #ffffff;
          font-family: 'Space Mono', monospace;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .tp-writing-more:hover {
          background: #ffffff;
          color: #050505;
        }
        @media (prefers-reduced-motion: reduce) {
          .tp-writing-card {
            transition: none;
          }
          .tp-writing-card:hover {
            transform: none;
          }
        }
        @media (max-width: 600px) {
          .tp-writing-section {
            padding: 56px 16px 68px;
          }
          .tp-writing-top {
            margin-bottom: 24px;
          }
          .tp-writing-headline {
            font-size: 29px;
          }
          .tp-writing-arrows {
            display: none;
          }
          .tp-writing-row {
            gap: 14px;
          }
          .tp-writing-card {
            width: min(300px, 82vw);
            height: 350px;
          }
          .tp-writing-title {
            font-size: 46px;
          }
          .tp-writing-footer {
            margin-top: 26px;
          }
        }
      `}</style>

      <motion.div
        className="tp-writing-inner"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
        animate={revealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.9, ease: WRITING_EASE }}
      >
        <div className="tp-writing-top">
          <h2 className="tp-writing-headline">
            Notes from Pax Trail.
            <span className="tp-writing-headline-sub">New notes, always.</span>
          </h2>

          {posts.length > 0 && (
            <div className="tp-writing-arrows">
              <button
                type="button"
                className="tp-writing-arrow tp-writing-arrow-prev"
                onClick={() => handleScrollCard(-1)}
                aria-label="Previous note"
              >
                ←
              </button>
              <button
                type="button"
                className="tp-writing-arrow tp-writing-arrow-next"
                onClick={() => handleScrollCard(1)}
                aria-label="Next note"
              >
                →
              </button>
            </div>
          )}
        </div>

        {posts.length > 0 && (
          <div className="tp-writing-row" ref={rowRef}>
            {posts.map((post, idx) => (
              <a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`tp-writing-card tp-writing-poster-${idx % 3}${shouldReduceMotion ? ' no-motion' : ''}`}
              >
                <p className="tp-writing-date">{formatCardDate(post.date)}</p>
                <h3 className="tp-writing-title">{post.title}</h3>
                <span className="tp-writing-read">Read →</span>
              </a>
            ))}
          </div>
        )}

        <div className="tp-writing-footer">
          <a
            href={TRAIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tp-writing-more"
          >
            Read more on Pax Trail
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default WritingSection;
