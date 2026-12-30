import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const YT_EASE = [0.22, 1, 0.36, 1];
const SUBSCRIBE_URL = 'https://www.youtube.com/@thosynpaxlab?sub_confirmation=1';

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

const YouTubeSection = () => {
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 600px)').matches
      : false
  );
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const touchStartXRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const revealed = useRevealOnce(sectionRef, 0.08);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(max-width: 600px)');
    const onChange = (e) => {
      setIsMobile(e.matches);
      setPage(0);
    };
    setIsMobile(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadVideos() {
      try {
        const res = await fetch('/api/youtube', { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data?.videos)) {
          setVideos(data.videos.slice(0, 9));
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    loadVideos();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const totalPages = isMobile
    ? videos.length
    : Math.max(1, Math.ceil(videos.length / 3));

  useEffect(() => {
    if (page >= totalPages && totalPages > 0) {
      setPage(0);
    }
  }, [page, totalPages]);

  useEffect(() => {
    if (shouldReduceMotion || isPaused || videos.length === 0 || totalPages <= 1) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, videos.length, totalPages]);

  const handlePrev = () => {
    if (totalPages <= 1) return;
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    if (totalPages <= 1) return;
    setPage((prev) => (prev + 1) % totalPages);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX !== null && e.changedTouches && e.changedTouches.length > 0) {
      const deltaX = e.changedTouches[0].clientX - startX;
      if (deltaX < -40) {
        handleNext();
      } else if (deltaX > 40) {
        handlePrev();
      }
    }
    setIsPaused(false);
  };

  const trackTransform = isMobile
    ? `translateX(calc(-${page} * (84% + 12px)))`
    : `translateX(calc(-${page} * (100% + 16px)))`;

  return (
    <section
      className="tp-yt-section"
      ref={sectionRef}
      aria-label="Lessons on YouTube"
    >
      <style>{`
        .tp-yt-section {
          --yt-fg: #0a0a0a;
          --yt-mut: #52525b;
          --yt-card: #f4f4f5;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 28px 20px 48px;
          box-sizing: border-box;
          overflow-x: clip;
          font-family: 'Space Mono', monospace;
          color: var(--yt-fg);
        }
        .theme-dark .tp-yt-section {
          --yt-fg: #ffffff;
          --yt-mut: #a1a1aa;
          --yt-card: #141414;
        }
        .tp-yt-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
        }
        .tp-yt-heading {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: clamp(1.5rem, 2.6vw, 2.1rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin: 0 0 8px 0;
          color: var(--yt-fg);
        }
        .tp-yt-sub {
          font-family: 'Space Mono', monospace;
          font-size: 13.5px;
          line-height: 1.55;
          color: var(--yt-mut);
          margin: 0;
        }
        .tp-yt-sub-phone {
          display: none;
        }
        .tp-yt-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .tp-yt-sub-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #0a0a0a;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 999px;
          padding: 10px 18px;
          font-family: 'Space Mono', monospace;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 0.2s ease;
        }
        .tp-yt-sub-btn:hover {
          opacity: 0.85;
        }
        .tp-yt-sub-btn:focus-visible,
        .tp-yt-arrow-btn:focus-visible,
        .tp-yt-dot:focus-visible,
        .tp-yt-card:focus-visible {
          outline: 2px solid var(--yt-fg);
          outline-offset: 3px;
        }
        .tp-yt-arrow-btn {
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1px solid var(--yt-fg);
          background: transparent;
          color: var(--yt-fg);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-family: 'Space Mono', monospace;
          font-size: 16px;
          line-height: 1;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .tp-yt-arrow-btn:hover {
          background: var(--yt-fg);
          color: #ffffff;
        }
        .theme-dark .tp-yt-arrow-btn:hover {
          color: #0a0a0a;
        }
        .tp-yt-viewport {
          width: 100%;
          overflow: hidden;
        }
        .tp-yt-track {
          display: flex;
          gap: 16px;
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .tp-yt-track.no-motion {
          transition: none;
        }
        .tp-yt-card {
          flex: 0 0 calc((100% - 32px) / 3);
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: var(--yt-fg);
          box-sizing: border-box;
        }
        .tp-yt-thumb-wrap {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
          background: var(--yt-card);
        }
        .tp-yt-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tp-yt-card:hover .tp-yt-thumb {
          transform: scale(1.03);
        }
        .tp-yt-card-title {
          font-family: 'Space Mono', monospace;
          font-size: 13.5px;
          font-weight: 700;
          line-height: 1.45;
          color: var(--yt-fg);
          margin: 12px 2px 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .tp-yt-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 22px;
        }
        .tp-yt-dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background: var(--yt-mut);
          opacity: 0.4;
          cursor: pointer;
          transition: width 0.3s ease, opacity 0.3s ease, background-color 0.3s ease;
        }
        .tp-yt-dot.active {
          width: 24px;
          background: var(--yt-fg);
          opacity: 1;
        }
        @media (max-width: 900px) {
          .tp-yt-section {
            padding: 24px 16px 40px;
          }
        }
        @media (max-width: 600px) {
          .tp-yt-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
          }
          .tp-yt-sub-desktop {
            display: none;
          }
          .tp-yt-sub-phone {
            display: block;
          }
          .tp-yt-track {
            gap: 12px;
          }
          .tp-yt-card {
            flex: 0 0 84%;
          }
        }
      `}</style>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
        animate={revealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.9, ease: YT_EASE }}
      >
        <div className="tp-yt-top">
          <div>
            <h2 className="tp-yt-heading">Lessons on YouTube</h2>
            <p className="tp-yt-sub tp-yt-sub-desktop">
              Webinars and walkthroughs you can watch for free.
            </p>
            <p className="tp-yt-sub tp-yt-sub-phone" aria-hidden="true">
              Free webinars and walkthroughs.
            </p>
          </div>

          <div className="tp-yt-controls">
            <a
              href={SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tp-yt-sub-btn"
            >
              Subscribe on YouTube
            </a>
            {videos.length > 0 && totalPages > 1 && (
              <>
                <button
                  type="button"
                  className="tp-yt-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous videos"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="tp-yt-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next videos"
                >
                  →
                </button>
              </>
            )}
          </div>
        </div>

        {videos.length > 0 && (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsPaused(false);
              }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="tp-yt-viewport">
              <div
                className={`tp-yt-track${shouldReduceMotion ? ' no-motion' : ''}`}
                style={{ transform: trackTransform }}
              >
                {videos.map((video) => (
                  <a
                    key={video.id}
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tp-yt-card"
                  >
                    <div className="tp-yt-thumb-wrap">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="tp-yt-thumb"
                        loading="lazy"
                      />
                    </div>
                    <p className="tp-yt-card-title">{video.title}</p>
                  </a>
                ))}
              </div>
            </div>

            {totalPages > 1 && (
              <div className="tp-yt-dots" role="tablist" aria-label="YouTube carousel pages">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={`yt-dot-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={page === idx}
                    aria-label={`Slide ${idx + 1}`}
                    className={`tp-yt-dot${page === idx ? ' active' : ''}`}
                    onClick={() => setPage(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default YouTubeSection;
