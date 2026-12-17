import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../../App.css';
import useSEO from '../../hooks/useSEO';
import { RESEARCH_ITEMS, RESEARCH_TRACKS } from './researchItems';

const LabResearch = () => {
  useSEO({
    title: 'Research | The Product Lab by Thosyn Pax',
    description:
      'Original research notes and video breakdowns from The Product Lab Research Division on VC, AR and VR, and Holograms from an African and emerging-market perspective.',
  });
  const [activeTrack, setActiveTrack] = useState('All');
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const tabRefs = useRef([]);

  const hasItems = RESEARCH_ITEMS.length > 0;
  const filteredItems =
    activeTrack === 'All'
      ? RESEARCH_ITEMS
      : RESEARCH_ITEMS.filter((item) => item.track === activeTrack);

  // Spotlight reacts to active track: newest item of selected track (or newest overall for All)
  const spotlightItem = filteredItems[0] || null;

  const getTrackCount = (track) =>
    track === 'All'
      ? RESEARCH_ITEMS.length
      : RESEARCH_ITEMS.filter((item) => item.track === track).length;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % RESEARCH_TRACKS.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + RESEARCH_TRACKS.length) % RESEARCH_TRACKS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = RESEARCH_TRACKS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTrack(RESEARCH_TRACKS[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const renderItemAction = (item, isSpotlight = false) => {
    const label = item.type === 'video' ? 'Watch' : 'Read';
    const className = isSpotlight ? 'research-spotlight-btn' : 'research-card-link';

    if (item.type === 'video' || item.link.startsWith('http')) {
      return (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          <span>{label}</span>
          <span aria-hidden="true">&#x2197;</span>
        </a>
      );
    }

    return (
      <Link to={item.link} className={className}>
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </Link>
    );
  };

  return (
    <div className="store-page-wrapper">
      <style>{`
        .research-library-shell {
          max-width: 1350px;
          margin: 0 auto;
          padding: 1rem 5% 5rem 5%;
          font-family: 'Space Mono', monospace;
          color: #111;
          display: grid;
          grid-template-columns: 240px minmax(0, 1fr);
          gap: 3.5rem;
          align-items: start;
        }
        .research-sidebar {
          position: sticky;
          top: 6rem;
        }
        .research-section-heading {
          font-family: 'Space Mono', monospace;
          font-size: 0.95rem;
          font-weight: 700;
          color: #111;
          margin: 0 0 1.25rem 0;
          padding-bottom: 0.75rem;
          border-bottom: 1.5px solid #111;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .research-sidebar-list {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .research-sidebar-tab {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.55rem 0.75rem;
          border-radius: 8px;
          border: 1.5px solid transparent;
          background: transparent;
          color: #444;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          font-weight: 400;
          text-align: left;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .research-sidebar-tab:hover {
          color: #111;
          background-color: rgba(17, 17, 17, 0.06);
        }
        .research-sidebar-tab[aria-selected="true"] {
          background-color: #111;
          color: #fff;
          font-weight: 700;
          border-color: #111;
        }
        .research-sidebar-count {
          font-size: 0.8rem;
          opacity: 0.75;
        }
        .research-main {
          min-width: 0;
        }
        .research-spotlight-wrap {
          margin-bottom: 3.5rem;
        }
        .research-spotlight-card {
          background-color: #ffffff;
          border: 2px solid #111;
          border-radius: 16px;
          padding: 1.75rem;
          box-shadow: 6px 6px 0px #111;
          display: grid;
          grid-template-columns: minmax(220px, 340px) minmax(0, 1fr);
          gap: 2rem;
          align-items: center;
        }
        .research-spotlight-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 10px;
          overflow: hidden;
          border: 1.5px solid #111;
          background: #eaeaea;
        }
        .research-spotlight-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .research-spotlight-body {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          min-width: 0;
        }
        .research-meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.55rem;
          font-size: 0.82rem;
          color: #444;
        }
        .research-pill {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border: 1px solid #111;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #111;
          background: #f7f7f7;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .research-pill.is-placeholder {
          border-style: dashed;
          color: #555;
        }
        .research-spotlight-title {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: clamp(1.35rem, 2.2vw, 1.85rem);
          font-weight: 700;
          line-height: 1.25;
          color: #111;
        }
        .research-two-line-preview {
          margin: 0;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #333;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .research-spotlight-footer {
          margin-top: 0.25rem;
        }
        .research-spotlight-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.75rem 1.5rem;
          background-color: #111;
          color: #fff;
          border: 2px solid #111;
          border-radius: 50px;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .research-spotlight-btn:hover {
          opacity: 0.85;
          transform: translateY(-1px);
        }
        .research-sidebar-tab:focus-visible,
        .research-spotlight-btn:focus-visible,
        .research-card-link:focus-visible {
          outline: 2px solid #111;
          outline-offset: 3px;
        }
        .research-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.75rem;
        }
        .research-card {
          background-color: #ffffff;
          border: 2px solid #111;
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .research-card:hover {
          transform: translateY(-3px);
          box-shadow: 5px 5px 0px #111;
        }
        .research-card-thumb {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 10px;
          overflow: hidden;
          border: 1.5px solid #111;
          background: #eaeaea;
        }
        .research-card-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .research-video-badge {
          position: absolute;
          bottom: 10px;
          right: 10px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #111;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          border: 1.5px solid #fff;
        }
        .research-card-title {
          margin: 0;
          font-family: 'Space Mono', monospace;
          font-size: 1.15rem;
          font-weight: 700;
          line-height: 1.35;
          color: #111;
        }
        .research-card-summary {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: #333;
        }
        .research-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid rgba(17, 17, 17, 0.15);
        }
        .research-card-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.92rem;
          font-weight: 700;
          color: #111;
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        @media (max-width: 900px) {
          .research-library-shell {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .research-sidebar {
            position: static;
          }
          .research-spotlight-card {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }
        @media (max-width: 768px) {
          .research-spotlight-card {
            padding: 1.35rem;
            box-shadow: 4px 4px 0px #111;
          }
          .research-grid {
            grid-template-columns: 1fr;
          }
          .research-card {
            padding: 1.35rem;
          }
          .research-collage-wrap {
            max-width: 100%;
            overflow: hidden;
            transform: scale(0.86);
            transform-origin: center center;
          }
        }
      `}</style>

      {/* ── SECTION 1: HERO (Page title + one-line intro) ── */}
      <section className="story-intro-section" style={{ paddingTop: '8rem', paddingBottom: '3.5rem', borderBottom: 'none' }}>
        <div className="story-intro-container">
          <div className="story-intro-left">
            <h1 className="story-intro-title">
              The Lab.<br />Research Division.
            </h1>
          </div>
          <div className="story-intro-right">
            <p className="story-intro-desc">
              We investigate the questions that product teams in emerging markets are too busy shipping to ask. Then we publish what we find.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: NFX-STYLE SIDEBAR + SPOTLIGHT & LIBRARY GRID ── */}
      <section className="research-library-shell" aria-label="Research Library">
        {/* Left Sidebar: Tracks */}
        <aside className="research-sidebar" aria-label="Research track filters">
          <h2 className="research-section-heading">
            <span>Tracks</span>
          </h2>
          <div
            className="research-sidebar-list"
            role="tablist"
            aria-label="Research tracks"
            aria-orientation="vertical"
          >
            {RESEARCH_TRACKS.map((track, idx) => (
              <button
                key={track}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={activeTrack === track}
                tabIndex={activeTrack === track ? 0 : -1}
                className="research-sidebar-tab"
                onClick={() => setActiveTrack(track)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{track}</span>
                {hasItems && (
                  <span className="research-sidebar-count">· {getTrackCount(track)}</span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Right Main Column: Spotlight + Card Grid */}
        <div className="research-main">
          {spotlightItem && (
            <div className="research-spotlight-wrap">
              <h2 className="research-section-heading">
                <span>Spotlight</span>
              </h2>
              <article className="research-spotlight-card" aria-labelledby={`spotlight-${spotlightItem.id}`}>
                {(spotlightItem.featuredImage || spotlightItem.thumbnail) && (
                  <div className="research-spotlight-media">
                    <img
                      src={spotlightItem.featuredImage || spotlightItem.thumbnail}
                      alt={spotlightItem.title}
                    />
                    {spotlightItem.type === 'video' && (
                      <span className="research-video-badge" aria-hidden="true">
                        <i className="fas fa-play"></i>
                      </span>
                    )}
                  </div>
                )}

                <div className="research-spotlight-body">
                  <div className="research-meta-row">
                    <span className="research-pill">{spotlightItem.type === 'video' ? 'Video' : 'Article'}</span>
                    <span className="research-pill">{spotlightItem.track}</span>
                    {spotlightItem.isPlaceholder && (
                      <span className="research-pill is-placeholder">Placeholder</span>
                    )}
                    <span>{spotlightItem.date}</span>
                  </div>

                  <h3 id={`spotlight-${spotlightItem.id}`} className="research-spotlight-title">
                    {spotlightItem.title}
                  </h3>

                  <p className="research-two-line-preview">
                    {spotlightItem.summary}
                  </p>

                  <div className="research-spotlight-footer">
                    {renderItemAction(spotlightItem, true)}
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* Filtered Card Grid */}
          <div role="tabpanel" aria-label={`${activeTrack} research items`}>
            <h2 className="research-section-heading" aria-live="polite">
              <span>
                {activeTrack === 'All' ? 'All Research' : activeTrack}
                {hasItems ? ` · ${filteredItems.length}` : ''}
              </span>
            </h2>

            {filteredItems.length > 0 ? (
              <div className="research-grid">
                {filteredItems.map((item) => {
                  const thumb = item.featuredImage || item.thumbnail;
                  return (
                    <article key={item.id} id={item.id} className="research-card">
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {thumb && (
                          <div className="research-card-thumb">
                            <img src={thumb} alt={item.title} loading="lazy" />
                            {item.type === 'video' && (
                              <span className="research-video-badge" aria-hidden="true">
                                <i className="fas fa-play"></i>
                              </span>
                            )}
                          </div>
                        )}

                        <div className="research-meta-row">
                          <span className="research-pill">{item.type === 'video' ? 'Video' : 'Article'}</span>
                          <span className="research-pill">{item.track}</span>
                          <span>{item.date}</span>
                        </div>

                        <h3 className="research-card-title">{item.title}</h3>
                        <p className="research-card-summary">{item.summary}</p>
                      </div>

                      <div className="research-card-footer">
                        {renderItemAction(item, false)}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '1rem', lineHeight: 1.7, color: '#444' }}>
                {hasItems
                  ? `No research notes or videos in ${activeTrack} yet.`
                  : 'Research notes and videos are coming soon. Subscribe below to be notified when the first note drops.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter underneath */}
      <section style={{ width: '100%', overflow: 'hidden', paddingBottom: '6rem' }}>
        <div style={{ width: '110vw', marginLeft: '-5vw', height: '1.5px', backgroundColor: '#111', transform: 'rotate(-0.2deg)', marginBottom: '4rem' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '1350px', margin: '0 auto', textAlign: 'center', padding: '0 5%' }}>
          <p style={{ fontSize: '1.15rem', color: '#111', marginBottom: '1.5rem', fontWeight: 'bold', fontFamily: "'Space Mono', monospace" }}>
            Next research note dropping soon. Subscribe to be notified.
          </p>
          {subscribed ? (
            <div style={{ color: '#111', fontSize: '1.05rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', fontFamily: "'Space Mono', monospace", justifyContent: 'center' }}>
              <i className="fas fa-check-circle" style={{ marginRight: '8px', color: '#111' }}></i> You're on the list.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '500px', width: '100%' }}>
              <input
                type="email"
                placeholder="your@email.com"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                style={{ flex: '1', minWidth: '250px', padding: '1rem', borderRadius: '50px', border: '1px solid #111', fontSize: '1rem', fontFamily: "'Space Mono', monospace", outline: 'none' }}
              />
              <button type="submit" style={{ padding: '1rem 2.5rem', backgroundColor: '#111', color: '#fff', border: 'none', borderRadius: '50px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', fontFamily: "'Space Mono', monospace" }}>
                Notify me
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── SECTION 5: THE LAB IS OPEN ── */}
      <section className="story-intro-section" style={{ paddingBottom: '8rem', borderBottom: 'none', overflowX: 'hidden' }}>
        <div className="story-intro-container" style={{ alignItems: 'center' }}>
          <div className="story-intro-left">
            <span className="mag-badge-label light" style={{ display: 'block', marginBottom: '1.5rem', color: '#555', fontFamily: "'Space Mono', monospace" }}>
              {'{ Open Call }'}
            </span>
            <h1 className="story-intro-title" style={{ marginBottom: '2rem' }}>
              The lab is open.
            </h1>
            <p className="story-intro-desc" style={{ marginBottom: '2.5rem', fontSize: '1.15rem', maxWidth: '500px' }}>
              We are looking for builders, educators, and researchers who want to contribute original thinking to these three focus areas. If that is you, reach out.
            </p>
            <a href="mailto:lab@thosynpax.com,thosynpax@gmail.com" className="store-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', padding: '1rem 2.5rem', backgroundColor: '#111', color: '#fff', textDecoration: 'none', borderRadius: '50px', fontWeight: 'bold', fontSize: '1rem', width: 'max-content' }}>
              <span>Join the Research Division</span>
              <span className="store-btn-arrow" style={{ marginLeft: '10px' }}>&#x2197;</span>
            </a>
          </div>
          <div className="story-intro-right research-collage-wrap" style={{ justifyContent: 'center', position: 'relative', height: '450px', display: 'flex', alignItems: 'center' }}>

            {/* Card 1 (Back left) */}
            <div style={{ position: 'absolute', width: '320px', height: '400px', backgroundColor: '#f3f2ef', borderRadius: '16px', border: '2px solid #111', transform: 'rotate(-10deg) translateX(-15px)', zIndex: 1, padding: '0.75rem', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
              <div style={{ position: 'relative', width: '100%', flex: 1, borderRadius: '8px', overflow: 'hidden' }}>
                <img loading="lazy" src="/studio/studio-1.jpg" alt="Lab 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Card 2 (Middle right) */}
            <div style={{ position: 'absolute', width: '320px', height: '400px', backgroundColor: '#f3f2ef', borderRadius: '16px', border: '2px solid #111', transform: 'rotate(8deg) translateX(15px)', zIndex: 2, padding: '0.75rem', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
              <div style={{ position: 'relative', width: '100%', flex: 1, borderRadius: '8px', overflow: 'hidden' }}>
                <img loading="lazy" src="/studio/studio-2.jpg" alt="Lab 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Card 3 (Front) */}
            <div style={{ position: 'absolute', width: '320px', backgroundColor: '#f3f2ef', borderRadius: '16px', border: '2px solid #111', zIndex: 3, padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              {/* Image container */}
              <div style={{ position: 'relative', width: '100%', height: '380px', borderRadius: '8px', overflow: 'hidden' }}>
                <img loading="lazy" src="/studio/studio-8.jpg" alt="Lab Front" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LabResearch;
