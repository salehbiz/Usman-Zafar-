import { BLOGS_DATA, BOOKS_CONTENT, SERVICE_CONTENT } from '../constants';
import schema from './schema.json';
import { LANDING_BY_PATH, LANDING_PAGES } from './landing';
import { ENGAGEMENT_BY_SLUG, ENGAGEMENTS } from './engagements';

export const SITE = 'https://www.usmanzafar.com';
export const DEFAULT_OG = `${SITE}/og-image.jpg`;

export interface Seo {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  image: string;
  type: 'website' | 'article' | 'book';
  jsonLd: object[];
}

type Entry = { title: string; description: string; canonical?: string };

const STATIC: Record<string, Entry> = {
  '/': { title: 'Dr. Usman Zafar | Board Advisor & Global Market Acceleration', description: 'Board advisor and non-executive director helping technology companies, investors and governments enter new markets and scale. 25+ years, US$200M+ programmes delivered.' },
  '/about': { title: 'About Dr. Usman Zafar | Board Advisor, Former Public Sector CIO', description: '25+ years leading market expansion, AI and digital transformation across the Middle East, Europe, Africa and Asia-Pacific. CEO of World Business Hub, author of four books, Top 51 Global Smart Cities Leader.' },
  '/services': { title: 'Board Advisory, AI & Smart City Services | Dr. Usman Zafar', description: 'Board advisory and market acceleration, AI advisory, smart cities strategy, fundraising and keynote speaking for companies and governments worldwide.' },
  '/solutions': { title: 'Global Market Acceleration Solutions | Dr. Usman Zafar', description: 'Execution-led solutions that give you C-level access, market entry plans and investor introductions in new markets, without building a local sales team first.' },
  '/essential-market-entry': { title: 'Essential Market Entry Advisory | Dr. Usman Zafar', description: 'Light-touch market entry support: 12-month entry plan, 5 key account introductions per month, investor mapping and monthly progress reporting.' },
  '/growth-acceleration': { title: 'Growth Acceleration Advisory | Dr. Usman Zafar', description: 'Structured scaling in new markets: 12-month plan with KPIs, 8–10 qualified introductions per month, active funding facilitation and bi-monthly board reports.' },
  '/premium-strategic': { title: 'Premium Strategic Advisory | C-Level Access | Dr. Usman Zafar', description: 'High-impact C-level penetration: quarterly strategic reviews, 12–15 introductions per month, PPP/BOT advisory support and bi-weekly reporting.' },
  '/enterprise-advisory': { title: 'Enterprise Board Advisory | Dr. Usman Zafar', description: 'Full-spectrum market acceleration: 12-month strategic plan, 5–7 meetings per week, end-to-end funding and project execution, executive and board reporting.' },
  '/keynotes': { title: 'AI, Smart Cities & Leadership Keynote Speaker in Dubai | Dr. Usman Zafar', description: 'Book Dr. Usman Zafar for keynotes on AI, digital sovereignty, smart cities and future economies. 100+ international keynotes, including UN and Smart Cities Council forums.' },
  '/books': { title: 'Books by Dr. Usman Zafar | AI for SMEs, Digital Sovereignty, Sentient Cities, The Wisdom Series', description: 'Four books: The Wisdom Series, and books on AI adoption for SME leaders, the global data wars and digital sovereignty, and how digital twins are transforming the cities of the future.' },
  '/blogs': { title: 'Insights on AI, Smart Cities & Board Governance | Dr. Usman Zafar', description: 'Articles, newsletter editions and popular LinkedIn posts by Dr. Usman Zafar on AI governance, smart cities, digital sovereignty and market expansion.' },
  '/media': { title: 'Media & Press | Dr. Usman Zafar', description: 'Magazine features, interviews, board appointments and a press archive from 2005 to 2026 for Dr. Usman Zafar, board advisor and CEO of World Business Hub.' },
  '/youtube': { title: 'Videos, Keynotes & Interviews | Dr. Usman Zafar', description: 'Watch keynotes, interviews and panel talks by Dr. Usman Zafar on AI, smart cities and business growth in the Middle East.' },
  '/awards': { title: 'Awards & Recognition | Dr. Usman Zafar', description: 'Recognitions including Top 51 Global Influential Smart Cities Leaders (2019) and Global Jury Member of the International Prime Awards.' },
  '/academic-experience': { title: 'Academic Experience & University Advisory Boards | Dr. Usman Zafar', description: 'Industry Advisory Committee at Higher Colleges of Technology, College Advisory Board at Ajman University, and former Acting MIS Department Chair at Al Ain University.' },
  '/education': { title: 'Education & Qualifications | Dr. Usman Zafar', description: 'Doctoral research, executive certifications and continuous learning of Dr. Usman Zafar, board advisor and AI and smart cities strategist.' },
  '/contact': { title: 'Contact Dr. Usman Zafar | Book a Board Advisory Consultation', description: 'Discuss board advisory, market entry, AI strategy or a keynote with Dr. Usman Zafar. Offices in Dubai and London. advisor@usmanzafar.com' },
  '/aria': { title: 'Aria – Executive Advisory Concierge | Dr. Usman Zafar', description: "Talk to Aria, Dr. Usman Zafar's executive advisory concierge, to assess your market-entry readiness, find the right advisory tier and prepare for a strategic call." },
  '/execution-brief': { title: 'The Execution Brief: Weekly Newsletter on AI, Smart Cities & Digital Sovereignty | Dr. Usman Zafar', description: 'A weekly briefing for boards and leaders: one idea, three board questions and the execution gaps in AI, smart cities and digital sovereignty. Join 3,000+ subscribers.' },
  // duplicates -> canonical
  '/newsletter': { title: 'The Execution Brief | Dr. Usman Zafar', description: 'Weekly newsletter by Dr. Usman Zafar.', canonical: '/execution-brief' },
  '/insights': { title: 'Insights on AI, Smart Cities & Board Governance | Dr. Usman Zafar', description: 'Articles on market entry, board governance, AI strategy and smart cities.', canonical: '/blogs' },
  '/videos': { title: 'Videos, Keynotes & Interviews | Dr. Usman Zafar', description: 'Keynotes, interviews and panel talks by Dr. Usman Zafar.', canonical: '/youtube' },
  '/services/essential-market-entry': { title: 'Essential Market Entry', description: 'Market entry advisory package.', canonical: '/essential-market-entry' },
  '/services/growth-acceleration': { title: 'Growth Acceleration', description: 'Growth acceleration package.', canonical: '/growth-acceleration' },
  '/services/premium-strategic-advisory': { title: 'Premium Strategic Advisory', description: 'C-level access package.', canonical: '/premium-strategic' },
  '/services/enterprise-advisory': { title: 'Enterprise Board Advisory', description: 'Enterprise board advisory package.', canonical: '/enterprise-advisory' },
};

const SERVICE_SEO: Record<string, Entry> = {
  'board-advisory-market-acceleration': { title: 'Board Advisory & Market Acceleration | Dr. Usman Zafar', description: 'Board advisory and C-level market acceleration for companies entering new markets, without hiring local sales or BD teams. 90+ global partnerships, 100+ projects.' },
  'smart-cities-strategic-advisory': { title: 'Smart Cities Strategic Advisory | Dr. Usman Zafar', description: 'Smart city strategy, digital twins, urban data platforms and PPP structuring for governments and solution providers worldwide.' },
  'artificial-intelligence-advisory': { title: 'AI Strategy & Advisory for Boards and Governments | Dr. Usman Zafar', description: 'AI strategy, governance and implementation guidance for boards, enterprises and public-sector leaders.' },
  'keynotes-public-speaking': { title: 'Keynote Speaker on AI & Smart Cities | Dr. Usman Zafar', description: 'Keynotes and panel moderation on AI, digital sovereignty, smart cities and the future of work for conferences, governments and corporate events.' },
  'academic-advisory-accreditation': { title: 'Academic Advisory & Accreditation Support | Dr. Usman Zafar', description: 'Industry advisory and accreditation support for universities and colleges, from curriculum relevance to industry partnerships.' },
  'fund-raising-services': { title: 'Fundraising & Investor Relations Advisory | Dr. Usman Zafar', description: 'Investor mapping, pitch readiness and introductions to investors, family offices and funds for growth-stage companies.' },
  'executive-training-coaching': { title: 'Executive Training & Leadership Coaching | Dr. Usman Zafar', description: 'Executive training and coaching on AI leadership, digital transformation and strategy for C-suite teams and government leaders.' },
};

function clean(s: string, max = 158) {
  const t = s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
}

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

export function getSeo(rawPath: string): Seo | null {
  const path = (rawPath.split(/[?#]/)[0].replace(/\/+$/, '') || '/');
  const base = { robots: 'index, follow, max-image-preview:large', image: DEFAULT_OG, type: 'website' as const };

  if (STATIC[path]) {
    const e = STATIC[path];
    const canonical = SITE + (e.canonical ?? (path === '/' ? '/' : path));
    return { ...base, ...e, canonical, jsonLd: path === '/' ? [schema] : [schema, crumbs([['Home', '/'], [e.title.split(' | ')[0].split(' – ')[0], path]])] };
  }
  const lp = LANDING_BY_PATH[path];
  if (lp) {
    const trail: [string, string][] = path === '/board-advisory' ? [['Home', '/'], ['Board Advisory', path]] : [['Home', '/'], ['Board Advisory', '/board-advisory'], [lp.breadcrumb, path]];
    const ld: object[] = [schema, crumbs(trail), {
      '@context': 'https://schema.org', '@type': 'Service', name: lp.h1, serviceType: lp.serviceType, description: lp.seoDescription, url: SITE + path,
      provider: { '@id': `${SITE}/#person` }, areaServed: lp.areaServed,
    }];
    if (lp.faqs.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: lp.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    return { ...base, title: lp.seoTitle, description: lp.seoDescription, canonical: SITE + path, jsonLd: ld };
  }
  if (path === '/board-engagements') {
    return { ...base, title: 'Board Engagements & Case Studies | Dr. Usman Zafar', description: 'Board, advisory and executive mandates held by Dr. Usman Zafar: Meridian Ventures, Belobaba, ]init[ AG, HYGEAR, AFIK Group, TR1ton Group and more across the GCC, Europe, Africa and Asia.', canonical: SITE + path,
      jsonLd: [schema, crumbs([['Home', '/'], ['Board Advisory', '/board-advisory'], ['Board Engagements', path]]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: ENGAGEMENTS.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.org, url: `${SITE}/board-engagements/${e.slug}` })) }] };
  }
  const em = path.match(/^\/board-engagements\/([a-z0-9-]+)$/);
  if (em && ENGAGEMENT_BY_SLUG[em[1]]) {
    const e = ENGAGEMENT_BY_SLUG[em[1]];
    return { ...base, type: 'article', title: `${e.org}: ${e.role} | Dr. Usman Zafar`, description: clean(e.summary), canonical: SITE + path,
      jsonLd: [schema, crumbs([['Home', '/'], ['Board Engagements', '/board-engagements'], [e.org, path]]), {
        '@context': 'https://schema.org', '@type': 'Article', headline: `${e.org} — ${e.role}`, description: clean(e.summary), url: SITE + path,
        author: { '@id': `${SITE}/#person` }, publisher: { '@id': `${SITE}/#org` }, about: { '@type': 'Organization', name: e.org },
        ...(e.source ? { citation: e.source.url } : {}),
      }] };
  }
  let m = path.match(/^\/pages\/([a-z0-9-]+)$/);
  if (m && SERVICE_CONTENT[m[1]]) {
    const s = SERVICE_CONTENT[m[1]];
    const e = SERVICE_SEO[m[1]] ?? { title: `${s.title} | Dr. Usman Zafar`, description: clean(s.subtitle) };
    return { ...base, ...e, canonical: SITE + path, jsonLd: [schema, crumbs([['Home', '/'], ['Services', '/services'], [s.title, path]]), {
      '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: e.description, url: SITE + path,
      provider: { '@id': `${SITE}/#person` }, areaServed: ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Kuwait', 'Oman', 'Middle East', 'North Africa'],
    }] };
  }
  m = path.match(/^\/(blogs|insights)\/([^/]+)$/);
  if (m) {
    const b = BLOGS_DATA.find(x => x.slug === m![2]);
    if (!b) return null;
    const url = `${SITE}/blogs/${b.slug}`;
    const image = SITE + b.image;
    return { ...base, type: 'article', image, title: b.title.length > 45 ? b.title : `${b.title} | Dr. Usman Zafar`, description: clean(b.excerpt), canonical: url, jsonLd: [schema, crumbs([['Home', '/'], ['Insights', '/blogs'], [b.title, `/blogs/${b.slug}`]]), {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: b.title, description: clean(b.excerpt), image,
      datePublished: isNaN(Date.parse(b.date)) ? undefined : new Date(b.date).toISOString().slice(0, 10),
      author: { '@id': `${SITE}/#person` }, publisher: { '@id': `${SITE}/#org` }, mainEntityOfPage: url,
      ...(b.link ? { sameAs: b.link } : {}),
    }] };
  }
  m = path.match(/^\/books\/([^/]+)$/);
  if (m && BOOKS_CONTENT[m[1]]) {
    const b = BOOKS_CONTENT[m[1]];
    return { ...base, type: 'book', image: SITE + b.image, title: `${b.title} – Book by Dr. Usman Zafar`, description: clean(b.subtitle + ' ' + b.description), canonical: SITE + path, jsonLd: [schema, crumbs([['Home', '/'], ['Books', '/books'], [b.title, path]])] };
  }
  return null;
}

export const NOT_FOUND: Seo = {
  title: 'Page not found | Dr. Usman Zafar', description: STATIC['/'].description, canonical: SITE + '/',
  robots: 'noindex, follow', image: DEFAULT_OG, type: 'website', jsonLd: [],
};

/** All indexable, canonical URLs (used for prerendering and the sitemap). */
export function allRoutes(): string[] {
  return [
    ...Object.keys(STATIC),
    ...Object.keys(SERVICE_CONTENT).map(k => `/pages/${k}`),
    ...Object.keys(BOOKS_CONTENT).map(k => `/books/${k}`),
    ...BLOGS_DATA.map(b => `/blogs/${b.slug}`),
    ...LANDING_PAGES.map(p => p.path),
    '/board-engagements',
    ...ENGAGEMENTS.map(e => `/board-engagements/${e.slug}`),
  ];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Head tags as an HTML string (used at build time). */
export function headHtml(s: Seo): string {
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<meta name="robots" content="${s.robots}" />`,
    `<link rel="canonical" href="${s.canonical}" />`,
    `<meta property="og:type" content="${s.type === 'article' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="Dr. Usman Zafar" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${s.canonical}" />`,
    `<meta property="og:image" content="${s.image}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(s.title)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${s.image}" />`,
    ...s.jsonLd.map(j => `<script type="application/ld+json" data-seo>${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}
