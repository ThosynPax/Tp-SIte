const UPLOADS_PLAYLIST_ID = 'UU-RwLGJY_ggKiNL16KqBkmg';
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

function parseIsoDurationSeconds(iso) {
  if (!iso || typeof iso !== 'string') return 0;
  const match = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return 0;
  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);
  return hours * 3600 + minutes * 60 + seconds;
}

function collapseSpaces(str) {
  return (str || '').replace(/\s{2,}/g, ' ').trim();
}

function pickBestThumbnail(thumbnails) {
  if (!thumbnails || typeof thumbnails !== 'object') return '';
  return (
    thumbnails.maxres?.url ||
    thumbnails.standard?.url ||
    thumbnails.high?.url ||
    thumbnails.medium?.url ||
    thumbnails.default?.url ||
    ''
  );
}

function shouldSkipVideo(video) {
  if (!video || !video.snippet) return true;
  if (video.status && video.status.privacyStatus !== 'public') return true;
  if (video.snippet.liveBroadcastContent === 'upcoming') return true;

  const title = collapseSpaces(video.snippet.title);
  if (!title) return true;
  if (/^EP\s/i.test(title)) return true;
  if (/short clips/i.test(title) || /#shorts/i.test(title)) return true;

  const seconds = parseIsoDurationSeconds(video.contentDetails?.duration);
  if (seconds <= 180) return true;

  return false;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ videos: [] });
  }

  try {
    const videoIds = [];
    let pageToken = '';

    for (let page = 0; page < 3; page += 1) {
      const params = new URLSearchParams({
        part: 'contentDetails',
        playlistId: UPLOADS_PLAYLIST_ID,
        maxResults: '50',
        key: apiKey,
      });
      if (pageToken) {
        params.set('pageToken', pageToken);
      }

      const listRes = await fetch(`${YOUTUBE_API_BASE}/playlistItems?${params.toString()}`);
      if (!listRes.ok) {
        return res.status(200).json({ videos: [] });
      }
      const listData = await listRes.json();
      const items = Array.isArray(listData.items) ? listData.items : [];

      for (const item of items) {
        const vid = item?.contentDetails?.videoId;
        if (vid && !videoIds.includes(vid)) {
          videoIds.push(vid);
        }
      }

      if (!listData.nextPageToken) break;
      pageToken = listData.nextPageToken;
    }

    if (videoIds.length === 0) {
      return res.status(200).json({ videos: [] });
    }

    const collected = [];
    for (let i = 0; i < videoIds.length; i += 50) {
      const batch = videoIds.slice(i, i + 50);
      const vParams = new URLSearchParams({
        part: 'snippet,contentDetails,status',
        id: batch.join(','),
        key: apiKey,
      });

      const videosRes = await fetch(`${YOUTUBE_API_BASE}/videos?${vParams.toString()}`);
      if (!videosRes.ok) {
        return res.status(200).json({ videos: [] });
      }
      const videosData = await videosRes.json();
      const vItems = Array.isArray(videosData.items) ? videosData.items : [];

      for (const video of vItems) {
        if (!shouldSkipVideo(video)) {
          collected.push({
            id: video.id,
            title: collapseSpaces(video.snippet.title),
            thumbnail: pickBestThumbnail(video.snippet.thumbnails),
          });
          if (collected.length >= 9) break;
        }
      }

      if (collected.length >= 9) break;
    }

    return res.status(200).json({ videos: collected.slice(0, 9) });
  } catch (_) {
    return res.status(200).json({ videos: [] });
  }
};
