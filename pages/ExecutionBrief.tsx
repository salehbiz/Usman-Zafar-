import React from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import NewsletterSignup from '../components/NewsletterSignup';
import { NEWSLETTER, EDITIONS } from '../newsletter';

const fmt = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const ExecutionBrief: React.FC = () => (
  <div className="bg-[#0B1F1C] text-white min-h-screen pt-36 pb-24">
    <div className="max-w-[1100px] mx-auto px-6 md:px-12">
      <header className="max-w-3xl mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-[#C8F16B]"></div>
          <span className="text-[#C8F16B] font-bold text-xs uppercase tracking-[0.2em]">Newsletter</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">{NEWSLETTER.name}</h1>
        <p className="mt-6 text-lg md:text-xl text-white/70 font-light leading-relaxed">{NEWSLETTER.tagline}</p>
        <ul className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
          <li className="rounded-2xl border border-white/10 p-4"><span className="block text-[#C8F16B] text-2xl font-semibold">{NEWSLETTER.subscribers}</span>subscribers on LinkedIn</li>
          <li className="rounded-2xl border border-white/10 p-4"><span className="block text-[#C8F16B] text-2xl font-semibold">5 min</span>to read each edition</li>
          <li className="rounded-2xl border border-white/10 p-4"><span className="block text-[#C8F16B] text-2xl font-semibold">Weekly</span>{NEWSLETTER.frequency.replace('Weekly, ', '')}</li>
        </ul>
      </header>

      <NewsletterSignup hidePageLink heading="Get each edition first" />

      <section aria-labelledby="what-you-get" className="mt-16 grid md:grid-cols-3 gap-6">
        <h2 id="what-you-get" className="sr-only">What each edition covers</h2>
        {[
          ['The idea', 'One development in AI, cities or digital sovereignty that boards should be paying attention to.'],
          ['Three board questions', 'Questions to take into your next board or leadership meeting.'],
          ['The execution gap', 'Where strategy usually breaks down in practice, drawn from 20+ years of delivery.'],
        ].map(([t, d]) => (
          <div key={t} className="rounded-[24px] bg-white/[0.03] border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-[#C8F16B]">{t}</h3>
            <p className="mt-2 text-white/70 font-light leading-relaxed">{d}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="editions" className="mt-20">
        <h2 id="editions" className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">Past editions</h2>
        <ol className="space-y-5">
          {EDITIONS.map(e => (
            <li key={e.number}>
              <a href={e.url} target="_blank" rel="noopener noreferrer"
                className="group block rounded-[24px] bg-white/[0.03] border border-white/10 p-6 md:p-8 hover:border-[#C8F16B]/40 transition-colors">
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-white/50">
                  <span className="text-[#C8F16B]">Edition {String(e.number).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1"><Calendar size={12} /> <time dateTime={e.date}>{fmt(e.date)}</time></span>
                </div>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold group-hover:text-[#C8F16B] transition-colors flex items-start gap-2">
                  {e.title} <ArrowUpRight size={20} className="shrink-0 mt-1" />
                </h3>
                <p className="mt-3 text-white/70 font-light leading-relaxed">{e.summary}</p>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  </div>
);

export default ExecutionBrief;
