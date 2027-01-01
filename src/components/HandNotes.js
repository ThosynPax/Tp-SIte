import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Each note is placed from one point on its target. `at` is that point as a
// share of the target's width and height. The rest are pixel offsets from it:
// t = text position, r = text tilt, s = arrow start, c = arrow bend, e = arrow tip.
export const NOTES = [
  { id: 'hero', text: "hi, that's me", target: '.tp-split-hero-img',
    desk: { at: [0, 0.8], t: [-265, 45], r: -5, s: [-130, 45], c: [-50, 50], e: [-6, -15] },
    phone: { at: [0.5, 0], t: [20, -52], r: -5, s: [14, -30], c: [-30, -34], e: [-36, 22] } },
  { id: 'cards', text: 'pick your door', target: '.tp-three-card',
    desk: { at: [0.5, 0], t: [130, -85], r: -4, s: [122, -60], c: [50, -72], e: [30, -10] },
    phone: { at: [0, 0], t: [22, -62], r: -4, s: [178, -44], c: [235, -46], e: [238, -8] } },
  { id: 'podcast', text: 'press play', target: '.tp-pod-play-btn',
    desk: { at: [0, 0.5], t: [-215, -85], r: -6, s: [-150, -45], c: [-120, 5], e: [-16, 2] },
    phone: { at: [0.5, 0], t: [-160, -96], r: -7, s: [-124, -62], c: [-112, -6], e: [-34, 4] } },
  { id: 'books', text: 'the long reads', target: '.tp-book-cover-box',
    desk: { pick: 'last', at: [1, 0.5], t: [110, -75], r: 5, s: [150, -30], c: [130, 25], e: [22, 15] },
    phone: { at: [0.5, 1], t: [60, 50], r: -4, s: [52, 64], c: [0, 70], e: [-6, 14] } },
  { id: 'writing', text: 'start with the newest', target: '.tp-writing-card',
    desk: { at: [0.5, 0], t: [250, -62], r: -3, s: [240, -40], c: [160, -75], e: [70, -10] },
    phone: { at: [0, 0], t: [80, -68], r: -3, s: [72, -48], c: [28, -52], e: [22, -12] } },
  { id: 'letter', text: "the next one's yours", target: '.tp-letter-form',
    desk: { at: [0, 0.5], t: [-275, -70], r: -6, s: [-185, -32], c: [-130, 18], e: [-18, 4] },
    phone: { at: [0, 0], t: [14, -56], r: -5, s: [196, -36], c: [250, -40], e: [252, -6] } },
];

const PHONE_QUERY = '(max-width: 600px)';
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap';

const CSS = `
.tp-hand-layer { position: absolute; left: 0; top: 0; width: 100%; height: 0; z-index: 20; pointer-events: none; }
.tp-hand-text { position: absolute; font-family: 'Caveat', cursive; font-weight: 600; font-size: 32px; line-height: 1; white-space: nowrap; color: #eee9dc; }
.tp-hand-arrow { position: absolute; left: 0; top: 0; width: 1px; height: 1px; overflow: visible; fill: none; stroke: #d9532c; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
@media (max-width: 600px) {
  .tp-hand-text { font-size: 26px; }
  .tp-hand-arrow { stroke-width: 2.2; }
  .tp-three-cards-section { padding-top: 96px !important; }
  .tp-books-section { padding-bottom: 110px !important; }
  .tp-writing-section .tp-writing-row { padding-top: 62px !important; }
  .tp-letter-section .tp-letter-form { margin-top: 64px !important; }
}
`;

// Layout position that ignores entrance animations (transforms).
function pagePosition(el) {
  let x = 0;
  let y = 0;
  for (let node = el; node; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return [x, y];
}

function targetBox(note, isPhone) {
  const found = document.querySelectorAll(note.target);
  if (!found.length) return null;
  const pos = isPhone ? note.phone : note.desk;
  const el = pos.pick === 'last' ? found[found.length - 1] : found[0];
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (!w || !h) return null;
  // The play button is centred with a transform, so measure from its player.
  if (note.id === 'podcast') {
    const player = el.offsetParent;
    const [px, py] = pagePosition(player);
    return [px + player.offsetWidth / 2 - w / 2, py + player.offsetHeight / 2 - h / 2, w, h];
  }
  const [x, y] = pagePosition(el);
  return [x, y, w, h];
}

function measure() {
  const isPhone = window.matchMedia(PHONE_QUERY).matches;
  // Between phone and wide desktop there is no room beside the content.
  if (!isPhone && window.innerWidth < 1150) return [];
  return NOTES.map((note) => {
    const box = targetBox(note, isPhone);
    if (!box) return null;
    const pos = isPhone ? note.phone : note.desk;
    const X = box[0] + box[2] * pos.at[0];
    const Y = box[1] + box[3] * pos.at[1];
    const add = (p) => [X + p[0], Y + p[1]];
    const S = add(pos.s);
    const C = add(pos.c);
    const E = add(pos.e);
    const angle = Math.atan2(E[1] - C[1], E[0] - C[0]);
    const len = isPhone ? 11 : 14;
    const wing = (d) => [E[0] - len * Math.cos(angle + d), E[1] - len * Math.sin(angle + d)];
    const w1 = wing(0.55);
    const w2 = wing(-0.5);
    const path =
      `M${S} C${[S[0] + (C[0] - S[0]) * 0.7, S[1] + (C[1] - S[1]) * 0.7 + 3]} ` +
      `${[C[0] + (E[0] - C[0]) * 0.4 - 3, C[1] + (E[1] - C[1]) * 0.4]} ${E} ` +
      `M${w1} Q${[(w1[0] + E[0]) / 2 + 1, (w1[1] + E[1]) / 2 - 1]} ${E} L${w2}`;
    const [left, top] = add(pos.t);
    return { id: note.id, text: note.text, left, top, rotate: pos.r, path };
  }).filter(Boolean);
}

const HandNotes = () => {
  const [items, setItems] = useState([]);
  const last = useRef('');

  useEffect(() => {
    if (!document.querySelector(`link[href="${FONT_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = FONT_URL;
      document.head.appendChild(link);
    }

    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (!window.matchMedia) return;
        const next = measure();
        const key = JSON.stringify(next);
        if (key !== last.current) {
          last.current = key;
          setItems(next);
        }
      });
    };

    // Feeds, images and fonts load late and move things, so keep watching.
    const resize = window.ResizeObserver ? new window.ResizeObserver(update) : null;
    if (resize) resize.observe(document.body);
    const mutation = new window.MutationObserver(update);
    mutation.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    const timers = [300, 1500, 4000].map((ms) => window.setTimeout(update, ms));
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      if (resize) resize.disconnect();
      mutation.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('load', update);
      timers.forEach(window.clearTimeout);
    };
  }, []);

  return createPortal(
    <div className="tp-hand-layer" aria-hidden="true">
      <style>{CSS}</style>
      {items.map((item) => (
        <React.Fragment key={item.id}>
          <div
            className="tp-hand-text"
            style={{ left: item.left, top: item.top, transform: `rotate(${item.rotate}deg)` }}
          >
            {item.text}
          </div>
          <svg className="tp-hand-arrow">
            <path d={item.path} />
          </svg>
        </React.Fragment>
      ))}
    </div>,
    document.body
  );
};

export default HandNotes;
