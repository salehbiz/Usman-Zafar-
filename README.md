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

## The Execution Brief

- After each edition goes out on LinkedIn, add it to the top of `EDITIONS` in `newsletter.ts`.
- Email sign-ups currently open a pre-filled email to advisor@usmanzafar.com. To collect them in Kit instead, paste the Kit form ID into `KIT_FORM_ID` in `newsletter.ts`.

## Removing a page

Add a permanent redirect for its URL in `vercel.json`, so existing links and search results keep working.
