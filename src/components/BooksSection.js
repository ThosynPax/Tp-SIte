import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BOOKS_EASE = [0.22, 1, 0.36, 1];

const BOOKS = [
  {
    cover: '/covers/business-analysis.jpg',
    name: 'Everything Made Sense Until Someone Asked Why',
    link: 'https://afriheals.selar.com/216225981e',
    zoom: 1.07,
  },
  {
    cover: '/covers/vibecoders-playbook.png',
    name: "The VibeCoder's Playbook v1.1",
    link: 'https://afriheals.selar.com/9010y11p1y',
    zoom: 1,
  },
];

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

const BooksSection = () => {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const revealed = useRevealOnce(sectionRef, 0.1);

  return (
    <section
      className="tp-books-section"
      ref={sectionRef}
      aria-label="Books"
    >
      <style>{`
        .tp-books-section {
          width: 100%;
          background: #050505;
          color: #ffffff;
          overflow: hidden;
          padding: 84px 0 44px;
          box-sizing: border-box;
          text-align: center;
        }
        .tp-books-head {
          padding: 0 20px;
          margin-bottom: 12px;
        }
        .tp-books-headline {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: 46px;
          font-weight: 600 !important;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0;
          color: #ffffff;
        }
        .tp-books-headline-sub {
          display: block;
          color: #62626a;
        }
        .tp-books-scroll {
          width: 100%;
          overflow-x: auto;
          overflow-y: visible;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%);
          mask-image: linear-gradient(to bottom, transparent 0, #000 56px, #000 calc(100% - 56px), transparent 100%);
        }
        .tp-books-scroll::-webkit-scrollbar {
          display: none;
        }
        .tp-books-row {
          display: flex;
          align-items: flex-start;
          gap: 80px;
          width: max-content;
          max-width: none;
          margin: 0 auto;
          padding: 64px 56px 96px;
          box-sizing: border-box;
        }
        .tp-book-link {
          position: relative;
          display: block;
          width: 250px;
          flex: none;
          scroll-snap-align: center;
          text-decoration: none;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tp-book-link:hover {
          transform: translateY(-8px);
        }
        .tp-book-link:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 8px;
          border-radius: 12px;
        }
        .tp-book-glow {
          position: absolute;
          inset: -16px;
          width: calc(100% + 32px);
          height: calc(100% + 32px);
          object-fit: cover;
          filter: blur(46px) saturate(1.9) brightness(1.25);
          opacity: 0.55;
          pointer-events: none;
          border-radius: 16px;
          z-index: 0;
        }
        .tp-book-cover-box {
          position: relative;
          z-index: 1;
          width: 100%;
          aspect-ratio: 0.66;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 28px 60px rgba(0, 0, 0, 0.78), 0 10px 24px rgba(0, 0, 0, 0.55);
          background: #111111;
        }
        .tp-book-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .tp-book-sheen {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            125deg,
            rgba(255, 255, 255, 0.26) 0%,
            rgba(255, 255, 255, 0.08) 34%,
            rgba(255, 255, 255, 0) 34.5%,
            rgba(255, 255, 255, 0) 74%,
            rgba(255, 255, 255, 0.1) 100%
          );
        }
        .tp-book-reflect {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(100% + 4px);
          height: 80px;
          overflow: hidden;
          pointer-events: none;
          border-radius: 10px;
          opacity: 0.45;
          filter: blur(7px);
          -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%);
          z-index: 0;
        }
        .tp-book-reflect img {
          width: 100%;
          aspect-ratio: 0.66;
          object-fit: cover;
          display: block;
          transform: scaleY(-1);
        }
        @media (max-width: 600px) {
          .tp-books-section {
            padding: 64px 0 36px;
          }
          .tp-books-head {
            padding: 0 16px;
            margin-bottom: 4px;
          }
          .tp-books-headline {
            font-size: 29px;
          }
          .tp-books-scroll {
            -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 42px, #000 calc(100% - 42px), transparent 100%);
            mask-image: linear-gradient(to bottom, transparent 0, #000 42px, #000 calc(100% - 42px), transparent 100%);
          }
          .tp-books-row {
            gap: 22px;
            padding: 46px 24px 72px;
          }
          .tp-book-link {
            width: calc((100vw - 48px - 22px) / 2);
            max-width: 190px;
          }
          .tp-book-glow {
            filter: blur(30px) saturate(1.9) brightness(1.25);
          }
          .tp-book-reflect {
            height: 54px;
          }
        }
      `}</style>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
        animate={revealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.9, ease: BOOKS_EASE }}
      >
        <div className="tp-books-head">
          <h2 className="tp-books-headline">
            I also write books.
            <span className="tp-books-headline-sub">Pick one up.</span>
          </h2>
        </div>

        <div className="tp-books-scroll">
          <div className="tp-books-row">
            {BOOKS.map((book) => (
              <a
                key={book.link}
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={book.name}
                className="tp-book-link"
              >
                <img
                  src={book.cover}
                  alt=""
                  aria-hidden="true"
                  className="tp-book-glow"
                  loading="lazy"
                />
                <div className="tp-book-cover-box">
                  <img
                    src={book.cover}
                    alt=""
                    className="tp-book-cover-img"
                    style={
                      book.zoom && book.zoom !== 1
                        ? { transform: `scale(${book.zoom})` }
                        : undefined
                    }
                    loading="lazy"
                  />
                  <div className="tp-book-sheen" aria-hidden="true" />
                </div>
                <div className="tp-book-reflect" aria-hidden="true">
                  <img
                    src={book.cover}
                    alt=""
                    style={
                      book.zoom && book.zoom !== 1
                        ? { transform: `scaleY(-1) scale(${book.zoom})` }
                        : undefined
                    }
                    loading="lazy"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BooksSection;
