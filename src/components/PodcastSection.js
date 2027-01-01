import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const PODCAST_EASE = [0.22, 1, 0.36, 1];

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

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, shouldReduceMotion, revealed]);

  return revealed;
}

const PODCAST_RSS_URL = 'https://anchor.fm/s/ef8b43dc/podcast/rss';
const SPOTIFY_SHOW_URL = 'https://open.spotify.com/show/6fCxwjIOauwOpBrmlgqODB';

function getTagText(parent, tagName) {
  if (!parent) return '';
  const direct = parent.getElementsByTagName(tagName);
  if (direct && direct.length > 0 && direct[0].textContent) {
    return direct[0].textContent.trim();
  }
  const local = tagName.includes(':') ? tagName.split(':')[1] : tagName;
  const nsNodes = parent.getElementsByTagNameNS('*', local);
  if (nsNodes && nsNodes.length > 0 && nsNodes[0].textContent) {
    return nsNodes[0].textContent.trim();
  }
  return '';
}

function getItunesImageHref(parent) {
  if (!parent) return '';
  const direct = parent.getElementsByTagName('itunes:image');
  if (direct && direct.length > 0) {
    const href = direct[0].getAttribute('href');
    if (href) return href.trim();
  }
  const nsNodes = parent.getElementsByTagNameNS('*', 'image');
  for (let i = 0; i < nsNodes.length; i += 1) {
    const node = nsNodes[i];
    if (node.parentNode === parent) {
      const href = node.getAttribute('href');
      if (href) return href.trim();
    }
  }
  return '';
}

function cleanEpisodeTitle(rawTitle) {
  if (!rawTitle) return '';
  return rawTitle.replace(/\s*[-–—]?\s*\bEP\.?\s*\d+\s*$/i, '').trim();
}

function formatDurationMinutes(rawDuration) {
  if (!rawDuration) return '';
  const trimmed = rawDuration.trim();
  let totalSeconds = 0;
  if (trimmed.includes(':')) {
    const parts = trimmed.split(':').map((n) => parseInt(n, 10) || 0);
    if (parts.length === 3) {
      totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
      totalSeconds = parts[0] * 60 + parts[1];
    }
  } else {
    totalSeconds = parseInt(trimmed, 10) || 0;
  }
  if (totalSeconds <= 0) return '';
  const mins = Math.max(1, Math.round(totalSeconds / 60));
  return `${mins} min`;
}

function formatShortDate(pubDate) {
  if (!pubDate) return '';
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function formatPlayerTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function parsePodcastRss(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'text/xml');
  const parserError = doc.querySelector('parsererror');
  if (parserError) {
    throw new Error('Invalid RSS XML');
  }

  const channel = doc.querySelector('channel');
  const channelImage = getItunesImageHref(channel);
  const items = Array.from(doc.querySelectorAll('channel > item'));

  const parsed = items
    .map((item) => {
      const episodeType = getTagText(item, 'itunes:episodeType').toLowerCase();
      if (episodeType === 'trailer') {
        return null;
      }

      const rawTitle = getTagText(item, 'title');
      const title = cleanEpisodeTitle(rawTitle);
      const enclosure = item.querySelector('enclosure');
      const audioUrl = enclosure ? (enclosure.getAttribute('url') || '').trim() : '';
      const pubDate = getTagText(item, 'pubDate');
      const timestamp = pubDate ? new Date(pubDate).getTime() : 0;
      const durationLabel = formatDurationMinutes(getTagText(item, 'itunes:duration'));
      const episodeNumber = getTagText(item, 'itunes:episode');
      const itemImage = getItunesImageHref(item);
      const customCover =
        itemImage && itemImage !== channelImage ? itemImage : '';

      return {
        id: audioUrl || `${rawTitle}-${pubDate}`,
        title,
        audioUrl,
        pubDate,
        timestamp: Number.isNaN(timestamp) ? 0 : timestamp,
        dateLabel: formatShortDate(pubDate),
        durationLabel,
        episodeNumber,
        customCover,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.timestamp - a.timestamp);

  return parsed;
}

const PodcastSection = () => {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const sectionRef = useRef(null);
  const playerBoxRef = useRef(null);
  const pendingAutoPlayRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRevealed = useRevealOnce(sectionRef, 0.08);
  const hasIntersectionObserver = typeof IntersectionObserver !== 'undefined';

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadFeed() {
      try {
        setLoading(true);
        setHasError(false);
        const res = await fetch(PODCAST_RSS_URL, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const xmlText = await res.text();
        const parsed = parsePodcastRss(xmlText);
        if (!active) return;
        if (parsed.length === 0) {
          setHasError(true);
        } else {
          setEpisodes(parsed.slice(0, 7));
          setSelectedIndex(0);
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (active) {
          setHasError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadFeed();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const activeEpisode = episodes[selectedIndex] || null;
  const pastEpisodes = episodes.slice(1, 7);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeEpisode) return;

    setCurrentTime(0);
    setDuration(0);
    if (pendingAutoPlayRef.current) {
      pendingAutoPlayRef.current = false;
      setHasStarted(true);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }
  }, [activeEpisode]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !activeEpisode || !activeEpisode.audioUrl) return;

    if (audio.paused) {
      setHasStarted(true);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  };

  const handleSelectPastEpisode = (pastIdx) => {
    const targetIndex = pastIdx + 1;
    if (targetIndex === selectedIndex) {
      handleTogglePlay();
    } else {
      pendingAutoPlayRef.current = true;
      setSelectedIndex(targetIndex);
    }
    if (playerBoxRef.current && typeof playerBoxRef.current.scrollIntoView === 'function') {
      playerBoxRef.current.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const activeCover = activeEpisode?.customCover || '/podcast/cover-navy.jpg';
  const activeMetaParts = [];
  if (selectedIndex === 0) activeMetaParts.push('Latest episode');
  if (activeEpisode?.episodeNumber) activeMetaParts.push(`EP ${activeEpisode.episodeNumber}`);
  if (activeEpisode?.dateLabel) activeMetaParts.push(activeEpisode.dateLabel);
  if (activeEpisode?.durationLabel) activeMetaParts.push(activeEpisode.durationLabel);

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      className="tp-podcast-section"
      ref={sectionRef}
      aria-label="The Product Lab Conversations Podcast"
    >
      <style>{`
        .tp-podcast-section {
          --pod-fg: #0a0a0a;
          --pod-card: #f4f4f5;
          --pod-mut: #52525b;
          --pod-olive-text: #3F4525;
          --pod-navy: #071B34;
          --pod-olive: #3F4525;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 56px 20px 56px;
          box-sizing: border-box;
          overflow-x: clip;
          font-family: 'Space Mono', monospace;
          color: var(--pod-fg);
        }
        .theme-dark .tp-podcast-section {
          --pod-fg: #ffffff;
          --pod-card: #141414;
          --pod-mut: #a1a1aa;
          --pod-olive-text: #A9B46A;
        }
        .tp-pod-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .tp-pod-headline {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: clamp(2.1rem, 4.4vw, 3.65rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.025em;
          margin: 0 0 18px 0;
          color: var(--pod-fg);
        }
        .tp-pod-line1 {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          flex-wrap: wrap;
        }
        .tp-pod-pill {
          width: 238px;
          height: 76px;
          border-radius: 999px;
          overflow: hidden;
          display: inline-block;
          flex: none;
        }
        .tp-pod-pill img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .tp-pod-mic {
          width: 34px;
          height: 38px;
          display: inline-block;
          vertical-align: -4px;
          margin-left: 12px;
        }
        .theme-dark .tp-pod-mic path {
          stroke: #ffffff;
        }
        .tp-pod-sub {
          font-family: 'Space Mono', monospace;
          font-size: 13.5px;
          line-height: 1.65;
          color: var(--pod-mut);
          max-width: 540px;
          margin: 0 auto;
        }
        .tp-pod-player {
          position: relative;
          width: 100%;
          height: 520px;
          background: var(--pod-navy);
          border-radius: 18px;
          overflow: hidden;
          margin-bottom: 36px;
          display: flex;
          align-items: flex-end;
        }
        .tp-pod-player-art {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          height: 100%;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          pointer-events: none;
          display: block;
        }
        .tp-pod-play-btn {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 78px;
          height: 78px;
          border-radius: 999px;
          background: var(--pod-olive);
          border: 2px solid #ffffff;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 3;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }
        .tp-pod-play-btn:hover {
          transform: translate(-50%, -50%) scale(1.06);
        }
        .tp-pod-play-btn:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 4px;
        }
        .tp-pod-player-info {
          position: relative;
          z-index: 2;
          padding: 32px 36px;
          width: 100%;
          box-sizing: border-box;
          background: linear-gradient(to top, rgba(7, 27, 52, 0.9) 0%, rgba(7, 27, 52, 0.45) 65%, transparent 100%);
        }
        .tp-pod-player-title {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: clamp(1.35rem, 2.2vw, 1.85rem);
          font-weight: 700;
          line-height: 1.25;
          color: #ffffff;
          margin: 0 0 8px 0;
          max-width: 560px;
        }
        .tp-pod-player-meta {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.78);
          margin: 0;
        }
        .tp-pod-progress-wrap {
          margin-top: 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          max-width: 460px;
        }
        .tp-pod-progress-track {
          flex: 1;
          height: 4px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 999px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .tp-pod-progress-fill {
          height: 100%;
          background: #ffffff;
          border-radius: 999px;
        }
        .tp-pod-progress-time {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.85);
          white-space: nowrap;
        }
        .tp-pod-past-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 18px;
        }
        .tp-pod-past-title {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: clamp(1.35rem, 2.2vw, 1.75rem);
          font-weight: 700;
          line-height: 1.25;
          color: var(--pod-fg);
          margin: 0;
        }
        .tp-pod-all-link {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: var(--pod-fg);
          text-decoration: none;
          white-space: nowrap;
        }
        .tp-pod-all-link:hover {
          text-decoration: underline;
        }
        .tp-pod-all-link:focus-visible {
          outline: 2px solid var(--pod-fg);
          outline-offset: 4px;
        }
        .tp-pod-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 16px;
        }
        .tp-pod-card {
          background: var(--pod-card);
          border-radius: 14px;
          padding: 10px;
          border: none;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          transition: transform 0.18s ease, background-color 0.2s ease;
        }
        .tp-pod-card:hover {
          transform: translateY(-2px);
        }
        .tp-pod-card:focus-visible {
          outline: 2px solid var(--pod-fg);
          outline-offset: 3px;
        }
        .tp-pod-card-cover {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          border-radius: 10px;
          overflow: hidden;
          background: var(--pod-navy);
        }
        .tp-pod-card-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .tp-pod-card-grad {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.35) 52%, transparent 100%);
          pointer-events: none;
        }
        .tp-pod-ep-pill {
          position: absolute;
          top: 10px;
          left: 10px;
          background: #ffffff;
          color: #0a0a0a;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 9px;
          border-radius: 999px;
          line-height: 1.1;
          z-index: 2;
        }
        .tp-pod-card-title {
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 12px;
          margin: 0;
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: 13.5px;
          font-weight: 700;
          line-height: 1.25;
          color: #ffffff;
          z-index: 2;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .tp-pod-card-meta {
          font-family: 'Space Mono', monospace;
          font-size: 11.5px;
          line-height: 1.4;
          color: var(--pod-mut);
          margin: 10px 2px 2px;
        }
        .tp-pod-placeholder-box {
          background: var(--pod-card);
          opacity: 0.7;
        }
        .tp-pod-fallback {
          text-align: center;
          padding: 24px 0 12px;
        }
        .tp-pod-fallback-link {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: var(--pod-fg);
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        .tp-pod-fallback-link:focus-visible {
          outline: 2px solid var(--pod-fg);
          outline-offset: 4px;
        }
        @media (max-width: 1100px) and (min-width: 601px) {
          .tp-pod-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 900px) {
          .tp-podcast-section {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
        @media (max-width: 600px) {
          .tp-podcast-section {
            padding: 32px 16px 32px;
          }
          .tp-pod-line1 {
            flex-direction: column;
            gap: 14px;
          }
          .tp-pod-pill {
            width: 100%;
            height: 96px;
          }
          .tp-pod-player {
            height: 380px;
          }
          .tp-pod-player-art {
            left: 50%;
            right: auto;
            top: 0;
            bottom: auto;
            transform: translateX(-50%);
            height: 78%;
            width: auto;
          }
          .tp-pod-player-info {
            padding: 20px;
          }
          .tp-pod-play-btn {
            width: 68px;
            height: 68px;
          }
          .tp-pod-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
          .tp-pod-card:nth-child(n + 3) {
            display: none;
          }
        }
      `}</style>

      <div className="tp-pod-header">
        <motion.h2
          className="tp-pod-headline"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          animate={sectionRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.0, ease: PODCAST_EASE }}
        >
          <span className="tp-pod-line1">
            <span>The Product Lab</span>
            <motion.span
              className="tp-pod-pill"
              initial={
                shouldReduceMotion
                  ? false
                  : { clipPath: 'inset(0 50% 0 50% round 999px)' }
              }
              animate={
                sectionRevealed || shouldReduceMotion
                  ? { clipPath: 'inset(0 0% 0 0% round 999px)' }
                  : { clipPath: 'inset(0 50% 0 50% round 999px)' }
              }
              transition={{ duration: 0.9, delay: 0.35, ease: PODCAST_EASE }}
            >
              <img src="/podcast/headline-pill.jpg" alt="" />
            </motion.span>
            <span style={{ whiteSpace: 'nowrap' }}>
              Conversations
              <motion.svg
                className="tp-pod-mic"
                viewBox="0 0 36 40"
                fill="none"
                aria-hidden="true"
                style={{ transformOrigin: '50% 80%' }}
                initial={shouldReduceMotion ? false : { rotate: 0 }}
                animate={
                  sectionRevealed && !shouldReduceMotion
                    ? { rotate: [0, -14, 10, -6, 3, 0] }
                    : { rotate: 0 }
                }
                transition={{ duration: 1.4, delay: 0.55, ease: PODCAST_EASE }}
              >
                <rect x="12" y="2" width="12" height="20" rx="6" fill="var(--pod-olive-text)" />
                <path
                  d="M7 17v3a11 11 0 0 0 22 0v-3"
                  stroke="#071B34"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M18 31v6M12 37h12"
                  stroke="#071B34"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </span>
        </motion.h2>
        <motion.p
          className="tp-pod-sub"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={sectionRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.9, delay: 0.2, ease: PODCAST_EASE }}
        >
          How do people learn skills that actually stick, and how do you build a business around that?
        </motion.p>
      </div>

      {hasError ? (
        <div className="tp-pod-fallback">
          <a
            href={SPOTIFY_SHOW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tp-pod-fallback-link"
          >
            Listen on Spotify
          </a>
        </div>
      ) : loading ? (
        <>
          <motion.div
            className="tp-pod-player tp-pod-placeholder-box"
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 60 }}
            animate={sectionRevealed || shouldReduceMotion ? { opacity: 0.7, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.9, delay: 0.35, ease: PODCAST_EASE }}
          />
          <motion.div
            className="tp-pod-past-head"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={sectionRevealed || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: PODCAST_EASE }}
          >
            <h3 className="tp-pod-past-title">Past episodes</h3>
            <Link to="/lab" className="tp-pod-all-link">
              All releases →
            </Link>
          </motion.div>
          <div className="tp-pod-grid" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={`pod-skel-${idx}`} className="tp-pod-card">
                <div className="tp-pod-card-cover tp-pod-placeholder-box" />
                <p className="tp-pod-card-meta">&nbsp;</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <audio
            ref={audioRef}
            src={activeEpisode?.audioUrl || ''}
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          />

          <motion.div
            className="tp-pod-player"
            ref={playerBoxRef}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 60 }}
            animate={sectionRevealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ duration: 0.9, delay: 0.35, ease: PODCAST_EASE }}
          >
            <img
              src={activeCover}
              alt={activeEpisode?.title || 'Latest episode'}
              className="tp-pod-player-art"
            />
            <button
              type="button"
              className="tp-pod-play-btn"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? `Pause ${activeEpisode?.title || 'episode'}` : `Play ${activeEpisode?.title || 'episode'}`}
            >
              {isPlaying ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: '3px' }}>
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              )}
            </button>

            <div className="tp-pod-player-info">
              <h3 className="tp-pod-player-title">{activeEpisode?.title}</h3>
              <p className="tp-pod-player-meta">{activeMetaParts.join(' · ')}</p>

              {hasStarted && (
                <div className="tp-pod-progress-wrap">
                  <div
                    className="tp-pod-progress-track"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration || 0)}
                    aria-valuenow={Math.round(currentTime || 0)}
                    onClick={handleSeek}
                  >
                    <div
                      className="tp-pod-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="tp-pod-progress-time">
                    {formatPlayerTime(currentTime)} / {formatPlayerTime(duration)}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            className="tp-pod-past-head"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={sectionRevealed || shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: PODCAST_EASE }}
          >
            <h3 className="tp-pod-past-title">Past episodes</h3>
            <Link to="/lab" className="tp-pod-all-link">
              All releases →
            </Link>
          </motion.div>

          <div className="tp-pod-grid">
            {pastEpisodes.map((ep, idx) => {
              const fallbackCover =
                idx % 2 === 0 ? '/podcast/cover-navy.jpg' : '/podcast/cover-olive.jpg';
              const coverSrc = ep.customCover || fallbackCover;
              const cardMeta = [ep.dateLabel, ep.durationLabel].filter(Boolean).join(' · ');

              return (
                <motion.button
                  key={ep.id}
                  type="button"
                  className="tp-pod-card"
                  onClick={() => handleSelectPastEpisode(idx)}
                  aria-label={`Play ${ep.title}`}
                  initial={
                    shouldReduceMotion || !hasIntersectionObserver
                      ? false
                      : { opacity: 0, y: 70 }
                  }
                  animate={
                    shouldReduceMotion || !hasIntersectionObserver
                      ? { opacity: 1, y: 0 }
                      : undefined
                  }
                  whileInView={
                    shouldReduceMotion || !hasIntersectionObserver
                      ? undefined
                      : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.08 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -2, transition: { duration: 0.18, ease: PODCAST_EASE } }
                  }
                  transition={{ duration: 0.85, delay: idx * 0.11, ease: PODCAST_EASE }}
                >
                  <div className="tp-pod-card-cover">
                    <img src={coverSrc} alt="" loading="lazy" />
                    <div className="tp-pod-card-grad" aria-hidden="true" />
                    {ep.episodeNumber && (
                      <span className="tp-pod-ep-pill">EP {ep.episodeNumber}</span>
                    )}
                    <h4 className="tp-pod-card-title">{ep.title}</h4>
                  </div>
                  <p className="tp-pod-card-meta">{cardMeta}</p>
                </motion.button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

export default PodcastSection;
