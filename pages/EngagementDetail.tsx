import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { ENGAGEMENT_BY_SLUG, ENGAGEMENTS } from '../seo/engagements';

const EngagementDetail: React.FC<{ NotFound: React.FC }> = ({ NotFound }) => {
  const { slug = '' } = useParams();
  const e = ENGAGEMENT_BY_SLUG[slug];
  if (!e) return <NotFound />;
  const others = ENGAGEMENTS.filter(x => x.slug !== slug).slice(0, 3);
  return (
    <div className="min-h-screen bg-[#F6F5EF] font-sans text-[#124442] pt-20">
      <article className="px-6 md:px-12 pt-12 pb-20 max-w-[1100px] mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-[#124442]/50 mb-8">
          <Link to="/" className="hover:text-[#124442]">Home</Link><span className="mx-2">/</span>
          <Link to="/board-engagements" className="hover:text-[#124442]">Board Engagements</Link><span className="mx-2">/</span>
          <span className="text-[#124442]/80">{e.org}</span>
        </nav>
        <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#124442]/60 mb-4">{e.sector}</p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08] mb-4">{e.org}</h1>
        <p className="text-xl md:text-2xl text-[#124442]/75 mb-10">{e.role}</p>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {[['Role', e.role], ['Region', e.location], ['Period', e.period]].map(([k, v]) => (
            <div key={k} className="bg-white/70 border border-[#124442]/5 rounded-2xl p-5">
              <dt className="text-xs uppercase tracking-widest text-[#124442]/50 mb-1">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">Context</h2>
        <p className="text-lg leading-relaxed text-[#124442]/80 mb-12">{e.summary}</p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-5">Mandate</h2>
        <ul className="space-y-4 mb-12">
          {e.mandate.map(m => (
            <li key={m} className="flex gap-4 items-start">
              <span className="w-6 h-6 rounded-full bg-[#124442]/5 flex items-center justify-center shrink-0 mt-1"><Check size={14} strokeWidth={3} /></span>
              <span className="text-lg text-[#124442]/80">{m}</span>
            </li>
          ))}
        </ul>
        <h2 className="text-2xl md:text-3xl font-semibold mb-5">Milestones</h2>
        <ol className="border-l-2 border-[#C8F16B] pl-6 space-y-6 mb-12">
          {e.milestones.map(m => (
            <li key={m.text}>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#124442]/50">{m.date}</p>
              <p className="text-lg text-[#124442]/85">{m.text}</p>
            </li>
          ))}
        </ol>
        {e.source && (
          <p className="text-sm text-[#124442]/60 mb-12">Source: <a href={e.source.url} target="_blank" rel="noopener" className="underline hover:text-[#124442]">{e.source.label}</a></p>
        )}
        <div className="bg-[#0B2625] text-white rounded-[32px] p-10 md:p-14">
          <h2 className="text-3xl font-semibold mb-4">Need the same for your company?</h2>
          <p className="text-white/70 mb-8 max-w-2xl">Board advisory and C-level market acceleration for companies entering the GCC and MENA.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C8F16B] text-[#0B1F1C] rounded-full font-bold hover:bg-white transition-colors">Book a Call <ArrowRight size={18} /></Link>
            <Link to="/board-advisory" className="inline-flex items-center justify-center px-8 py-4 border border-white/20 rounded-full font-semibold hover:border-white transition-colors">Explore Board Advisory</Link>
          </div>
        </div>
      </article>
      <section className="px-6 md:px-12 pb-24 max-w-[1100px] mx-auto">
        <h2 className="text-2xl font-semibold mb-6">More engagements</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {others.map(o => (
            <Link key={o.slug} to={`/board-engagements/${o.slug}`} className="bg-white/70 border border-[#124442]/5 rounded-3xl p-6 hover:border-[#124442]/30 transition-colors">
              <h3 className="text-lg font-semibold">{o.org}</h3>
              <p className="text-sm text-[#124442]/70">{o.role}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EngagementDetail;
