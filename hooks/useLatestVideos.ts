import { useEffect, useState } from 'react';
import { YouTubeVideo } from '../types';
import { YOUTUBE_VIDEOS } from '../content/youtube-videos';

interface FeedVideo { youtubeId: string; title: string; published: string; description: string }

/** Same topic groups as the saved list in content/youtube-videos.ts. */
export function categorise(title: string, published: string): string {
  const t = title.toLowerCase();
  if (Number(published.slice(0, 4)) < 2026) return 'Keynotes & Interviews';
  if (/robotaxi|waymo|air taxi|driverless|uber|transport|humanoid/.test(t)) return 'Autonomous Mobility';
  if (/job|layoff|hiring|skills|firing/.test(t)) return 'AI & Future of Work';
  if (/agent|agentic/.test(t)) return 'Agentic AI';
  if (/data|decrypt|passport|autonomy|colonialism|watched|blockchain|token|sovereign/.test(t)) return 'Digital Sovereignty & Security';
  return 'Smart Cities';
}

/** First meaningful line of a YouTube description, without links, hashtags or emoji call-to-action lines. */
export function summarise(description: string): string {
  const line = description.split('\n').map(s => s.trim())
    .find(s => s.length > 30 && !/^(https?:|#|watch|subscribe|strategic consultation)/i.test(s) && !/^\p{Extended_Pictographic}/u.test(s)) ?? '';
  if (line.length <= 170) return line;
  const cut = line.slice(0, 170);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  return end > 60 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });

/**
 * Starts with the saved video list (so pages are complete for search engines and first paint),
 * then adds any newer uploads from /api/youtube-latest once the page has loaded.
 */
export function useLatestVideos(): YouTubeVideo[] {
  const [videos, setVideos] = useState<YouTubeVideo[]>(YOUTUBE_VIDEOS);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/youtube-latest')
      .then(r => (r.ok ? r.json() : { videos: [] }))
      .then(({ videos: feed = [] }: { videos?: FeedVideo[] }) => {
        if (cancelled || !feed.length) return;
        const known = new Set(YOUTUBE_VIDEOS.map(v => v.youtubeId));
        const fresh: YouTubeVideo[] = feed
          .filter(v => !known.has(v.youtubeId))
          .map(v => ({
            id: `yt-${v.youtubeId}`,
            youtubeId: v.youtubeId,
            title: v.title,
            description: summarise(v.description),
            category: categorise(v.title, v.published),
            publishDate: fmt(v.published),
          }));
        if (!fresh.length) return;
        fresh[0].isFeatured = true;
        setVideos([...fresh, ...YOUTUBE_VIDEOS.map(v => ({ ...v, isFeatured: false }))]);
      })
      .catch(() => { /* keep the saved list */ });
    return () => { cancelled = true; };
  }, []);

  return videos;
}
