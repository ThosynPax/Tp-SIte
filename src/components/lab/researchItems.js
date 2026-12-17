/**
 * Research Library Listing for /lab/research
 *
 * ARTICLES (Markdown):
 * Add or edit `.md` files in `src/content/research/` with frontmatter:
 *   title, track, date, featuredImage, summary, type
 * The build script (`scripts/build-research.js`) automatically compiles all `.md`
 * files into `researchPosts.generated.json` on `npm start` and `npm run build`.
 *
 * VIDEOS:
 * Add video entries to `VIDEO_ITEMS` below. They live alongside articles in the
 * same listing and automatically sort by date (newest first).
 */

import generatedArticles from './researchPosts.generated.json';

export const RESEARCH_TRACKS = ['All', 'VC', 'AR and VR', 'Holograms'];

export const VIDEO_ITEMS = [
  {
    id: 'placeholder-ar-vr-video',
    type: 'video',
    track: 'AR and VR',
    title: '[Placeholder] Spatial Interfaces & Lightweight AR/VR',
    date: 'Dec 5, 2026',
    thumbnail: '/studio/studio-7.jpg',
    summary:
      'Sample placeholder video: breakdown on The Product Lab YouTube channel exploring practical AR and VR product workflows.',
    link: 'https://www.youtube.com/@thosynpaxlab',
    embedUrl: '',
    isPlaceholder: true,
  },
];

const parseDateValue = (dateStr) => {
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
};

// Combined list sorted newest-first so Spotlight always picks the most recent item
export const RESEARCH_ITEMS = [...generatedArticles, ...VIDEO_ITEMS].sort(
  (a, b) => parseDateValue(b.date) - parseDateValue(a.date)
);
