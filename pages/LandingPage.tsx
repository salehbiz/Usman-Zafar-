import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight, ArrowRight } from 'lucide-react';
import { LandingPageData, PROOF_STATS, PACKAGES, LINK_LABELS } from '../seo/landing';
import { ENGAGEMENT_BY_SLUG } from '../seo/engagements';
import EngagementModel from '../components/EngagementModel';

const LandingPage: React.FC<{ page: LandingPageData }> = ({ page }) => {
  const engagements = page.engagements.map(s => ENGAGEMENT_BY_SLUG[s]).filter(Boolean);
  return (
    <div className="min-h-screen bg-[#F6F5EF] font-sans text-[#124442] pt-20">
      {/* Hero */}
      <section className="px-6 md:px-12 pt-12 pb-16 max-w-[1400px] mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-[#124442]/50 mb-8">
          <Link to="/" className="hover:text-[#124442]">Home</Link>
          {page.path !== '/board-advisory' && (<> <span className="mx-2">/</span><Link to="/board-advisory" className="hover:text-[#124442]">Board Advisory</Link></>)}
          <span className="mx-2">/</span><span className="text-[#124442]/80">{page.breadcrumb}</span>
        </nav>
        <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#124442]/60 mb-5">{page.eyebrow}</p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08] max-w-5xl mb-8">{page.h1}</h1>
        <p className="text-lg md:text-xl text-[#124442]/75 leading-relaxed max-w-3xl">{page.intro}</p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C8F16B] text-[#0B1F1C] rounded-full font-bold hover:bg-[#124442] hover:text-white transition-colors">
            Book a Strategic Call <ArrowRight size={18} />
          </Link>
          <a href="#packages" className="inline-flex items-center justify-center px-8 py-4 border border-[#124442]/20 rounded-full font-semibold hover:border-[#124442] transition-colors">
            View Packages
          </a>
        </div>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {PROOF_STATS.map(s => (
            <div key={s.label} className="bg-white/60 border border-[#124442]/5 rounded-3xl p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl md:text-4xl font-semibold tracking-tight">{s.value}</dd>
              <dd className="text-sm text-[#124442]/60 mt-1">{s.label}</dd>
            </div>
          ))}
        </dl>
        <EngagementModel className="mt-8" />
      </section>

      {/* Body */}
      <section className="border-t border-[#124442]/5">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 md:px-12 py-16 lg:py-24">
          <div className="lg:col-span-8 space-y-14">
            {page.sections.map(sec => (
              <div key={sec.title}>
                <h2 className="text-2xl md:text-3xl font-semibold mb-5">{sec.title}</h2>
                {sec.body && <p className="text-lg leading-relaxed text-[#124442]/80">{sec.body}</p>}
                {sec.bullets && (
                  <ul className={`space-y-4 ${sec.body ? 'mt-6' : ''}`}>
                    {sec.bullets.map(b => (
                      <li key={b} className="flex gap-4 items-start">
                        <span className="w-6 h-6 rounded-full bg-[#124442]/5 flex items-center justify-center shrink-0 mt-1"><Check size={14} strokeWidth={3} /></span>
                        <span className="text-lg leading-relaxed text-[#124442]/80">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {engagements.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Selected board engagements</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {engagements.map(e => (
                    <Link key={e.slug} to={`/board-engagements/${e.slug}`} className="group bg-white/70 border border-[#124442]/5 rounded-3xl p-6 hover:border-[#124442]/30 transition-colors">
                      <p className="text-xs uppercase tracking-widest text-[#124442]/50 mb-2">{e.sector}</p>
                      <h3 className="text-xl font-semibold mb-1">{e.org}</h3>
                      <p className="text-sm text-[#124442]/70">{e.role}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold mt-4">Read case study <ArrowUpRight size={14} /></span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {page.faqs.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Frequently asked questions</h2>
                <div className="space-y-3">
                  {page.faqs.map(f => (
                    <details key={f.q} className="group bg-white/70 border border-[#124442]/5 rounded-2xl p-6">
                      <summary className="cursor-pointer list-none flex justify-between gap-4 text-lg font-semibold">
                        <h3 className="text-lg font-semibold">{f.q}</h3>
                        <span className="text-[#124442]/40 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                      </summary>
                      <p className="mt-4 text-[#124442]/80 leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="bg-[#124442] text-[#F3F6F4] p-8 rounded-[32px] shadow-xl">
                <h2 className="text-2xl font-semibold mb-2">Discuss your expansion</h2>
                <p className="text-[#F3F6F4]/70 text-sm mb-6">A 30-minute call to review your market, targets and the right engagement model.</p>
                <Link to="/contact" className="block text-center w-full py-4 bg-[#C8F16B] text-[#0B1F1C] rounded-xl font-bold hover:bg-white transition-colors">Book a Call</Link>
                <a href="mailto:advisor@usmanzafar.com" className="block text-center text-sm text-[#F3F6F4]/70 mt-4 hover:text-white">advisor@usmanzafar.com</a>
              </div>
              <div className="bg-white/60 border border-[#124442]/5 p-8 rounded-[32px]">
                <h2 className="font-semibold mb-4 text-sm uppercase tracking-widest text-[#124442]/50">Related</h2>
                <ul className="space-y-4">
                  {page.related.map(r => (
                    <li key={r}><Link to={r} className="flex items-center justify-between gap-3 text-[#124442]/80 font-medium hover:text-[#124442]">{LINK_LABELS[r] ?? r}<ArrowUpRight size={16} className="text-[#124442]/30 shrink-0" /></Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto scroll-mt-32">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">Advisory packages</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PACKAGES.map(p => (
            <Link key={p.path} to={p.path} className="bg-[#0B2625] text-white rounded-3xl p-8 hover:bg-[#124442] transition-colors">
              <h3 className="text-lg font-semibold mb-3">{p.name}</h3>
              <p className="text-base font-semibold text-[#C8F16B]">{p.price}</p>
              <p className="text-sm text-white/60 mt-3">{p.note}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
