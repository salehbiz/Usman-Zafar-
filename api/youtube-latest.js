// Vercel serverless function: returns the latest long-form uploads from
// youtube.com/@drusmansofficial, read from YouTube's public RSS feed (no API key).
// The response is cached at Vercel's edge for an hour, so YouTube is asked at most once an hour.

const CHANNEL_ID = 'UC1t_QSqkx88VGWi-iuj8W2g';
// "UULF" + channel ID (without "UC") is the channel's long-form uploads playlist, which leaves out Shorts.
const LONG_FORM_FEED = `https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${CHANNEL_ID.slice(2)}`;
const ALL_UPLOADS_FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const decode = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]).trim() : '';
};

export function parseFeed(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => ({
      youtubeId: pick(e, 'yt:videoId'),
      title: pick(e, 'title'),
      published: pick(e, 'published'),
      description: pick(e, 'media:description'),
      isShort: /\/shorts\//.test(e) || /#shorts/i.test(pick(e, 'title')),
    }))
    .filter(v => /^[\w-]{11}$/.test(v.youtubeId) && !v.isShort)
    .map(({ isShort, ...v }) => v);
}

async function getXml(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'usmanzafar.com video sync' } });
  if (!r.ok) throw new Error(`YouTube feed returned ${r.status}`);
  return r.text();
}

export default async function handler(req, res) {
  try {
    let videos = [];
    try {
      videos = parseFeed(await getXml(LONG_FORM_FEED));
    } catch {
      // Fall back to all uploads with Shorts filtered out.
      videos = parseFeed(await getXml(ALL_UPLOADS_FEED));
    }
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json({ videos });
  } catch (err) {
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    res.status(502).json({ videos: [], error: String(err && err.message || err) });
  }
}
