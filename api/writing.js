const TRAIL_BASE_URL = 'https://trail.thosynpax.com/';

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
};

function decodeHtmlEntities(text) {
  if (!text) return '';
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    const lower = entity.toLowerCase();
    if (NAMED_ENTITIES[lower]) return NAMED_ENTITIES[lower];
    if (lower.startsWith('#x')) {
      const code = parseInt(lower.slice(2), 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    if (lower.startsWith('#')) {
      const code = parseInt(lower.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return match;
  });
}

function stripTagsAndNormalize(html) {
  if (!html) return '';
  const noTags = html.replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(noTags).replace(/\s+/g, ' ').trim();
}

function extractArticleItems(html) {
  const results = [];
  const itemSplit = html.split(/<(?=[a-z]+[^>]*\bclass="[^"]*\barticle-item\b[^"]*")/i);

  for (let i = 1; i < itemSplit.length && results.length < 6; i += 1) {
    const block = itemSplit[i];

    const headerMatch = block.match(
      /class="[^"]*\barticle-item-header\b[^"]*"[\s\S]*?<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i
    );
    if (!headerMatch) continue;

    let url = '';
    try {
      url = new URL(decodeHtmlEntities(headerMatch[1].trim()), TRAIL_BASE_URL).toString();
    } catch (_) {
      continue;
    }

    const title = stripTagsAndNormalize(headerMatch[2]);
    if (!title) continue;

    const timeMatch = block.match(
      /class="[^"]*\batricle-item-time\b[^"]*"[^>]*>([\s\S]*?)<\/[a-z]+>/i
    );
    const rawDate = timeMatch ? stripTagsAndNormalize(timeMatch[1]) : '';
    const dateMatch = rawDate.match(/\d{4}-\d{2}-\d{2}/);
    const date = dateMatch ? dateMatch[0] : rawDate;

    results.push({ title, url, date });
  }

  return results;
}

function extractExcerptFromPostHtml(html) {
  if (!html) return '';
  const articleMatch = html.match(
    /<article\b[^>]*class="[^"]*\bpost\b[^"]*"[^>]*>([\s\S]*?)<\/article>/i
  );
  if (!articleMatch) return '';

  const withoutQuotes = articleMatch[1].replace(
    /<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi,
    ''
  );

  const pMatches = withoutQuotes.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi);
  for (const match of pMatches) {
    const plain = stripTagsAndNormalize(match[1]);
    if (plain.length > 40) {
      if (plain.length <= 160) return plain;
      return `${plain.slice(0, 157).trimEnd()}...`;
    }
  }

  return '';
}

module.exports = async function handler(req, res) {
  try {
    const indexRes = await fetch(TRAIL_BASE_URL);
    if (!indexRes.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json({ posts: [] });
    }

    const indexHtml = await indexRes.text();
    const items = extractArticleItems(indexHtml);
    if (items.length === 0) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json({ posts: [] });
    }

    const posts = await Promise.all(
      items.map(async (item) => {
        try {
          const postRes = await fetch(item.url);
          if (!postRes.ok) {
            return { ...item, excerpt: '' };
          }
          const postHtml = await postRes.text();
          return {
            ...item,
            excerpt: extractExcerptFromPostHtml(postHtml),
          };
        } catch (_) {
          return { ...item, excerpt: '' };
        }
      })
    );

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ posts });
  } catch (_) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ posts: [] });
  }
};
