/**
 * Research Library Listing for /lab/research
 *
 * ARTICLES (Markdown):
 * Add `.md` files in `src/content/research/` with frontmatter:
 *   title, track, date, featuredImage, summary, type
 * The build script (`scripts/build-research.js`) automatically compiles all `.md`
 * files into `researchPosts.generated.json` on `npm start` and `npm run build`.
 *
 * VIDEOS:
 * Add video entries to `VIDEO_ITEMS` below, e.g.:
 * {
 *   id: 'my-video-slug',
 *   type: 'video',
 *   track: 'AR and VR',
 *   title: 'Video Title',
 *   date: 'Dec 2026',
 *   thumbnail: '/studio/studio-7.jpg',
 *   summary: 'Short 1–2 line summary.',
 *   link: 'https://www.youtube.com/@thosynpaxlab',
 * }
 */

import generatedArticles from './researchPosts.generated.json';

export const RESEARCH_TRACKS = ['All', 'VC', 'AR and VR', 'Holograms'];

export const VIDEO_ITEMS = [];

const parseDateValue = (dateStr) => {
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
};

// Combined list sorted newest-first so Spotlight always picks the most recent item
export const RESEARCH_ITEMS = [...generatedArticles, ...VIDEO_ITEMS].sort(
  (a, b) => parseDateValue(b.date) - parseDateValue(a.date)
);
