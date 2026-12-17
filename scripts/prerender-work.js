const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const indexHtmlPath = path.join(buildDir, 'index.html');
const generatedResearchPath = path.join(
  __dirname,
  '..',
  'src',
  'components',
  'lab',
  'researchPosts.generated.json'
);

if (!fs.existsSync(indexHtmlPath)) {
  console.error('build/index.html not found. Run react-scripts build first.');
  process.exit(1);
}

const ROUTES = [
  {
    routeDir: 'work',
    title: 'Work with Thosyn Pax — Product Architect &amp; UX Engineer',
    description:
      'I help founders build products that work. Product architecture, building and improving products, product reviews, and AI assistants and automation.',
    url: 'https://thosynpax.com/work',
    image: 'https://thosynpax.com/og-work.jpg',
  },
  {
    routeDir: 'books',
    title: 'Books | Thosyn Pax',
    description: 'Books by Thosyn Pax. Coming soon.',
    url: 'https://thosynpax.com/books',
    image: 'https://thosynpax.com/tp-light.png',
  },
  {
    routeDir: path.join('lab', 'research'),
    title: 'Research | The Product Lab by Thosyn Pax',
    description:
      'Original research notes and video breakdowns from The Product Lab Research Division on VC, AR and VR, and Holograms from an African and emerging-market perspective.',
    url: 'https://thosynpax.com/lab/research',
    image: 'https://thosynpax.com/tp-light.png',
  },
];

let generatedArticles = [];
if (fs.existsSync(generatedResearchPath)) {
  generatedArticles = JSON.parse(fs.readFileSync(generatedResearchPath, 'utf8'));
  for (const post of generatedArticles) {
    ROUTES.push({
      routeDir: path.join('lab', 'research', post.slug),
      title: `${post.title} | The Product Lab Research`,
      description: post.summary || 'Research note from The Product Lab.',
      url: `https://thosynpax.com/lab/research/${post.slug}`,
      image: post.featuredImage
        ? `https://thosynpax.com${post.featuredImage}`
        : 'https://thosynpax.com/tp-light.png',
    });
  }
}

const replaceTagAttr = (source, selectorRegex, attr, value) => {
  return source.replace(selectorRegex, (match) => {
    const doubleQuoteRegex = new RegExp(`(${attr}=")[^"]*(")`, 'i');
    if (doubleQuoteRegex.test(match)) {
      return match.replace(doubleQuoteRegex, `$1${value}$2`);
    }
    const singleQuoteRegex = new RegExp(`(${attr}=')[^']*(')`, 'i');
    if (singleQuoteRegex.test(match)) {
      return match.replace(singleQuoteRegex, `$1${value}$2`);
    }
    return match;
  });
};

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

for (const route of ROUTES) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`);
  html = replaceTagAttr(html, /<meta\b[^>]*name=["']description["'][^>]*>/i, 'content', route.description);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:url["'][^>]*>/i, 'content', route.url);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:title["'][^>]*>/i, 'content', route.title);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:description["'][^>]*>/i, 'content', route.description);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:image["'][^>]*>/i, 'content', route.image);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:card["'][^>]*>/i, 'content', 'summary_large_image');
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:url["'][^>]*>/i, 'content', route.url);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:title["'][^>]*>/i, 'content', route.title);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:description["'][^>]*>/i, 'content', route.description);
  html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:image["'][^>]*>/i, 'content', route.image);
  html = replaceTagAttr(html, /<link\b[^>]*rel=["']canonical["'][^>]*>/i, 'href', route.url);

  const outDir = path.join(buildDir, route.routeDir);
  const outHtmlPath = path.join(outDir, 'index.html');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outHtmlPath, html, 'utf8');
  const displayRoute = route.routeDir.replace(/\\/g, '/');
  console.log(`Generated prerendered HTML for /${displayRoute} at build/${displayRoute}/index.html`);
}

// Automatically append generated research article URLs to build/sitemap.xml
const buildSitemapPath = path.join(buildDir, 'sitemap.xml');
if (generatedArticles.length > 0 && fs.existsSync(buildSitemapPath)) {
  let sitemapXml = fs.readFileSync(buildSitemapPath, 'utf8');
  const articleEntries = generatedArticles
    .filter((post) => !sitemapXml.includes(`https://thosynpax.com/lab/research/${post.slug}`))
    .map(
      (post) =>
        `  <url>\n    <loc>https://thosynpax.com/lab/research/${post.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    )
    .join('\n');
  if (articleEntries) {
    sitemapXml = sitemapXml.replace('</urlset>', `${articleEntries}\n</urlset>`);
    fs.writeFileSync(buildSitemapPath, sitemapXml, 'utf8');
    console.log(`Added ${generatedArticles.length} research article URL(s) to build/sitemap.xml`);
  }
}
