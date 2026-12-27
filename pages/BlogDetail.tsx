import NewsletterSignup from '../components/NewsletterSignup';
import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2, Tag, Linkedin, Twitter, ExternalLink, ArrowRight } from 'lucide-react';
import { NEWSLETTER } from '../newsletter';
import { BLOGS_DATA } from '../constants';
import FinalCTA from '../components/FinalCTA';

// Give each <h2> an id so the contents list can link to it.
const slugify = (t: string) =>
  t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const withHeadingIds = (html: string) => {
  const toc: { id: string; text: string }[] = [];
  const seen: Record<string, number> = {};
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (_m, attrs = '', inner) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
    let id = slugify(text) || 'section';
    seen[id] = (seen[id] || 0) + 1;
    if (seen[id] > 1) id = `${id}-${seen[id]}`;
    if (!/^go deeper$/i.test(text)) toc.push({ id, text });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });
  return { html: out, toc };
};

const BlogDetail: React.FC<{ NotFound?: React.FC }> = ({ NotFound }) => {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOGS_DATA.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const { html, toc } = useMemo(() => withHeadingIds(article?.content || ''), [article]);
  const [active, setActive] = useState<string>('');

  // Highlight the section being read
  useEffect(() => {
    if (!toc.length || typeof IntersectionObserver === 'undefined') return;
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-120px 0px -65% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [toc]);

  if (!article) {
    // Match the prerendered 404 page so hydration stays consistent
    if (NotFound) return <NotFound />;
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F5EF] text-[#124442] font-sans">
        <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Blog Not Found</h2>
            <Link to={'/blogs'} className="text-sm underline hover:text-[#C8F16B]">Back to Blogs</Link>
        </div>
      </div>
    );
  }

  const shareOnLinkedin = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(article.title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F6F5EF] pt-24 font-sans text-[#124442]">
       
       {/* Breadcrumb / Back */}
       <div className="px-6 md:px-12 max-w-[1000px] mx-auto mb-8">
          <Link 
             to={'/blogs'}
             className="flex items-center gap-2 text-[#124442]/60 hover:text-[#124442] font-medium transition-colors"
          >
             <ArrowLeft size={18} /> Back to Blogs
          </Link>
       </div>

       {/* Article Header */}
       <div className="px-6 md:px-12 max-w-[1000px] mx-auto mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
             <span className="px-3 py-1 rounded-full bg-[#124442]/5 text-[#124442] text-xs font-bold uppercase tracking-widest border border-[#124442]/10">
                {article.category}
             </span>
             <span className="flex items-center gap-2 text-[#124442]/50 text-xs font-medium uppercase tracking-widest">
                <Calendar size={12} /> {article.date}
             </span>
             <span className="flex items-center gap-2 text-[#124442]/50 text-xs font-medium uppercase tracking-widest">
                <Clock size={12} /> {article.readTime}
             </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#124442] leading-[1.1] tracking-tight mb-8">
             {article.title}
          </h1>

          <div className="flex items-center justify-between border-y border-[#124442]/10 py-6">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#124442] flex items-center justify-center text-white font-bold text-sm">
                   UZ
                </div>
                <div>
                   <p className="text-sm font-bold text-[#124442]">{article.author}</p>
                   <p className="text-xs text-[#124442]/50 uppercase tracking-widest">Global Advisor</p>
                </div>
             </div>
             
             <div className="flex gap-2">
                {article.link && (
                   <a 
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-full border border-[#124442]/10 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#124442]/60 hover:text-[#0077b5] hover:border-[#0077b5] transition-all"
                   >
                      <ExternalLink size={14} /> Read on LinkedIn
                   </a>
                )}
                <button 
                   onClick={shareOnLinkedin} 
                   className="w-10 h-10 rounded-full border border-[#124442]/10 flex items-center justify-center text-[#124442]/60 hover:text-[#0077b5] hover:border-[#0077b5] transition-all"
                   title="Share on LinkedIn"
                >
                   <Linkedin size={16} />
                </button>
                <button 
                   onClick={shareOnTwitter}
                   className="w-10 h-10 rounded-full border border-[#124442]/10 flex items-center justify-center text-[#124442]/60 hover:text-black hover:border-black transition-all"
                   title="Share on X"
                >
                   <Twitter size={16} />
                </button>
             </div>
          </div>
       </div>

       {/* Featured Image */}
       <div className="px-6 md:px-12 max-w-[1200px] mx-auto mb-16">
          <div className="relative w-full rounded-[32px] overflow-hidden shadow-xl bg-white flex justify-center items-center p-2 border border-[#124442]/10">
             <img src={article.image} alt={article.title} referrerPolicy="no-referrer" className="w-full h-auto max-h-[600px] object-contain rounded-[24px]" />
          </div>
       </div>

       {/* Article Content, with contents list and author card beside it on large screens */}
       <div className="px-6 md:px-12 max-w-[1400px] mx-auto mb-24 xl:grid xl:grid-cols-[220px_minmax(0,760px)_260px] xl:gap-12 xl:justify-center">
       <aside className="hidden xl:block" aria-label="In this article">
          {toc.length > 1 && (
             <nav className="sticky top-32">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#124442]/50 mb-4">In this article</p>
                <ol className="space-y-1 border-l border-[#124442]/10">
                   {toc.map((t) => (
                      <li key={t.id}>
                         <a
                            href={`#${t.id}`}
                            className={`block -ml-px pl-4 py-1.5 text-sm leading-snug border-l-2 transition-colors ${active === t.id ? 'border-[#C8F16B] text-[#124442] font-semibold' : 'border-transparent text-[#124442]/60 hover:text-[#124442]'}`}
                         >
                            {t.text}
                         </a>
                      </li>
                   ))}
                </ol>
             </nav>
          )}
       </aside>
       <article className="max-w-[760px] mx-auto xl:mx-0 w-full">
          <div 
            className="article-body"
            dangerouslySetInnerHTML={{ __html: html }} 
          />
          
          {/* Tags */}
          <div className="mt-16 pt-8 border-t border-[#124442]/10 flex flex-wrap gap-2">
             {article.tags.map((tag, idx) => (
                <span key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#124442]/5 text-[#124442]/70 text-sm font-medium hover:bg-[#124442]/10 transition-colors cursor-pointer">
                   <Tag size={12} /> {tag}
                </span>
             ))}
          </div>
         <div className="mt-16 not-prose">
            <NewsletterSignup variant="light" />
          </div>
       </article>
       <aside className="hidden xl:block" aria-label="About the author">
          <div className="sticky top-32 space-y-5">
             <div className="rounded-[24px] bg-[#0B1F1C] text-white p-6">
                <div className="flex items-center gap-3">
                   <img src="/images/dr-usman-zafar-headshot.webp" alt="Dr. Usman Zafar" width={56} height={56} className="w-14 h-14 rounded-full object-cover ring-2 ring-[#C8F16B]" />
                   <div>
                      <p className="font-semibold leading-tight">Dr. Usman Zafar</p>
                      <p className="text-xs text-white/60 mt-0.5">Board Advisor · Market Accelerator</p>
                   </div>
                </div>
                <p className="mt-4 text-sm text-white/75 leading-relaxed">
                   Former public sector CIO. 60+ board engagements across 20+ countries, and author of four books.
                </p>
                <Link to="/contact" className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#C8F16B] text-[#0B1F1C] text-sm font-bold hover:bg-white transition-colors">
                   Book a Call <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/about" className="mt-3 block text-center text-xs text-white/60 hover:text-white underline underline-offset-4">
                   About Dr. Usman
                </Link>
             </div>
             <div className="rounded-[24px] bg-white border border-[#124442]/10 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#124442]/50">Weekly newsletter</p>
                <p className="mt-2 font-semibold text-[#124442] leading-snug">{NEWSLETTER.name}</p>
                <p className="mt-2 text-sm text-[#124442]/70 leading-relaxed">{NEWSLETTER.tagline}</p>
                <p className="mt-2 text-xs text-[#124442]/50">{NEWSLETTER.subscribers} subscribers</p>
                <Link to={NEWSLETTER.path} className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-[#124442]/20 text-[#124442] text-sm font-semibold hover:bg-[#124442] hover:text-white transition-colors">
                   Subscribe
                </Link>
             </div>
          </div>
       </aside>
       </div>

       <FinalCTA />
    </div>
  );
};

export default BlogDetail;
