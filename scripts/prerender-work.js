const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const indexHtmlPath = path.join(buildDir, 'index.html');
const workDir = path.join(buildDir, 'work');
const workHtmlPath = path.join(workDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('build/index.html not found. Run react-scripts build first.');
  process.exit(1);
}

const title = 'Work with Thosyn Pax — Product Architect &amp; UX Engineer';
const description =
  'I help founders build products that work. Product architecture, building and improving products, product reviews, and AI assistants and automation.';
const url = 'https://thosynpax.com/work';
const image = 'https://thosynpax.com/og-work.jpg';

let html = fs.readFileSync(indexHtmlPath, 'utf8');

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

html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
html = replaceTagAttr(html, /<meta\b[^>]*name=["']description["'][^>]*>/i, 'content', description);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:url["'][^>]*>/i, 'content', url);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:title["'][^>]*>/i, 'content', title);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:description["'][^>]*>/i, 'content', description);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']og:image["'][^>]*>/i, 'content', image);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:card["'][^>]*>/i, 'content', 'summary_large_image');
html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:url["'][^>]*>/i, 'content', url);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:title["'][^>]*>/i, 'content', title);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:description["'][^>]*>/i, 'content', description);
html = replaceTagAttr(html, /<meta\b[^>]*property=["']twitter:image["'][^>]*>/i, 'content', image);
html = replaceTagAttr(html, /<link\b[^>]*rel=["']canonical["'][^>]*>/i, 'href', url);

fs.mkdirSync(workDir, { recursive: true });
fs.writeFileSync(workHtmlPath, html, 'utf8');
console.log('Generated prerendered HTML for /work at build/work/index.html');
