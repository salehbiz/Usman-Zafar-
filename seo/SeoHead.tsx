import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, NOT_FOUND } from './meta';

function meta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = content;
}

/** Keeps title, description, canonical, social tags and JSON-LD in sync on client-side navigation. */
export default function SeoHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    const s = getSeo(pathname) ?? NOT_FOUND;
    document.title = s.title;
    meta('name', 'description', s.description);
    meta('name', 'robots', s.robots);
    meta('property', 'og:type', s.type === 'article' ? 'article' : 'website');
    meta('property', 'og:title', s.title);
    meta('property', 'og:description', s.description);
    meta('property', 'og:url', s.canonical);
    meta('property', 'og:image', s.image);
    meta('name', 'twitter:title', s.title);
    meta('name', 'twitter:description', s.description);
    meta('name', 'twitter:image', s.image);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = s.canonical;
    document.head.querySelectorAll('script[data-seo]').forEach(n => n.remove());
    s.jsonLd.forEach(j => {
      const sc = document.createElement('script');
      sc.type = 'application/ld+json'; sc.setAttribute('data-seo', '');
      sc.textContent = JSON.stringify(j);
      document.head.appendChild(sc);
    });
  }, [pathname]);
  return null;
}
