# usmanzafar.com

Website of Dr. Usman Zafar: board advisory, books, keynotes, insights and The Execution Brief newsletter.

Built with React, Vite and Tailwind, deployed on Vercel. Every page is prerendered to static HTML at build time, so search engines and AI crawlers see full content, titles, descriptions and structured data.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build: client, SSR bundle, prerender + sitemap
npm run preview  # serve the production build
```

## Where things live

| What | File |
|---|---|
| Page titles, descriptions, structured data, sitemap routes | `seo/meta.ts` |
| Board advisory landing pages | `seo/landing.ts` |
| Board engagements | `seo/engagements.ts` |
| Services, books, blog posts | `constants.tsx` |
| Newsletter settings and past editions | `newsletter.ts` |
| Redirects and caching headers | `vercel.json` |
| YouTube videos (saved list) | `content/youtube-videos.ts` |
| Latest YouTube uploads (live) | `api/youtube-latest.js`, `hooks/useLatestVideos.ts` |

## The Execution Brief

- After each edition goes out on LinkedIn, add it to the top of `EDITIONS` in `newsletter.ts`.
- Email sign-ups go straight into Kit (form "The Execution Brief", ID in `KIT_FORM_ID` in `newsletter.ts`). New subscribers get Kit's confirmation email first.

## YouTube videos

New long-form uploads appear on the site automatically. `api/youtube-latest.js` reads the channel's public YouTube feed (no API key, Shorts excluded, cached for an hour), and the video sections add anything newer than the saved list. Every few months, refresh `content/youtube-videos.ts` so the full archive is in the pre-built pages for search engines.

## Removing a page

Add a permanent redirect for its URL in `vercel.json`, so existing links and search results keep working.
