import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, ShieldCheck, X, ChevronLeft, ChevronRight } from 'lucide-react';

import { AWARDS, INTERNATIONAL_HONOURS, CERTIFICATES } from '../content/awards';

const ALL = [...AWARDS, ...INTERNATIONAL_HONOURS, ...CERTIFICATES];

const SectionHeading: React.FC<{ kicker: string; title: string }> = ({ kicker, title }) => (
  <div className="mb-10">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#124442]/60">{kicker}</p>
    <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#124442]">{title}</h2>
  </div>
);

const AwardsListing: React.FC = () => {

  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % ALL.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + ALL.length) % ALL.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="bg-[#F6F5EF] min-h-screen font-sans text-[#124442] selection:bg-[#C8F16B] selection:text-[#0B1F1C]">
      
      {/* 1. HERO SECTION - Dark Theme */}
      <section className="relative w-full py-32 lg:py-40 px-6 md:px-12 bg-[#0B1F1C] overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.05]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#124442] rounded-full blur-[120px] opacity-50 translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C8F16B]/5 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10 max-w-[1400px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-8">
               <Trophy size={14} className="text-[#C8F16B]" />
               <span className="text-[#C8F16B] text-xs font-bold uppercase tracking-widest">Excellence</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-semibold text-white tracking-tighter mb-6 leading-[1.05] drop-shadow-2xl">
                Awards & <br/> Recognitions
            </h1>
            
            <p className="text-xl text-[#F3F6F4]/80 font-light max-w-2xl mx-auto leading-relaxed">
                Global recognition for leadership, innovation and impact across technology, governance and business: 24 awards and honours and 23 certificates since 2004.
            </p>
        </div>
      </section>

      {/* 2. AWARDS & HONOURS */}
      <section className="px-6 md:px-12 pt-24 pb-12 max-w-[1400px] mx-auto">
         <SectionHeading kicker={`${AWARDS.length + INTERNATIONAL_HONOURS.length} awards & honours`} title="Awards & honours" />
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {AWARDS.map((award, i) => (
               <button
                  key={award.image}
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group text-left flex flex-col rounded-[24px] overflow-hidden bg-gradient-to-br from-[#134443] to-[#0B1F1E] border border-[#C8F16B]/10 hover:shadow-[0_20px_40px_-10px_rgba(200,241,107,0.15)] hover:-translate-y-1 transition-all duration-500"
               >
                  <div className="relative aspect-[6/7] w-full overflow-hidden bg-[#0B1F1E]">
                     <img src={award.image} alt={award.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                     {award.year && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B1F1C]/80 backdrop-blur text-[#C8F16B] text-xs font-bold">{award.year}</span>
                     )}
                  </div>
                  <div className="p-7 flex flex-col flex-grow">
                     <h3 className="text-xl font-bold text-[#F6F5EF] mb-3 leading-tight">{award.title}</h3>
                     <p className="text-[#F6F5EF]/70 text-[15px] leading-relaxed font-light">{award.description}</p>
                  </div>
               </button>
            ))}
         </div>
      </section>

      {/* 3. INTERNATIONAL HONOURS */}
      <section className="px-6 md:px-12 py-12 max-w-[1400px] mx-auto">
         <SectionHeading kicker="2021–2025" title="International honours & guest of honour invitations" />
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERNATIONAL_HONOURS.map((h, i) => (
               <button
                  key={h.image}
                  type="button"
                  onClick={() => setOpen(AWARDS.length + i)}
                  className="group text-left flex flex-col sm:flex-row gap-0 sm:gap-6 rounded-[24px] overflow-hidden bg-white border border-[#124442]/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
               >
                  <div className="sm:w-[42%] shrink-0 aspect-[4/3] sm:aspect-auto bg-[#0B1F1C] flex items-center justify-center overflow-hidden">
                     <img src={h.image} alt={h.title} loading="lazy" className="w-full h-full object-contain" />
                  </div>
                  <div className="p-6 sm:pl-0">
                     <span className="inline-block px-3 py-1 rounded-full bg-[#0B1F1C] text-[#C8F16B] text-xs font-bold">{h.year}</span>
                     <h3 className="mt-3 text-lg font-bold text-[#124442] leading-snug">{h.title}</h3>
                     <p className="mt-1 text-sm font-semibold text-[#124442]/80">{h.issuer}</p>
                     <p className="mt-2 text-sm text-[#124442]/70 leading-relaxed">{h.description}</p>
                  </div>
               </button>
            ))}
         </div>
      </section>

      {/* 4. CERTIFICATES */}
      <section className="px-6 md:px-12 pt-12 pb-24 max-w-[1400px] mx-auto">
         <SectionHeading kicker={`${CERTIFICATES.length} certificates · 2004–2024`} title="Certificates & recognition" />
         <p className="-mt-6 mb-10 text-[#124442]/70 max-w-2xl">Certificates of appreciation, membership and recognition from governments, universities and international bodies. Click any certificate to read it in full.</p>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATES.map((c, i) => (
               <button
                  key={c.image}
                  type="button"
                  onClick={() => setOpen(AWARDS.length + INTERNATIONAL_HONOURS.length + i)}
                  className="group text-left flex flex-col rounded-[20px] overflow-hidden bg-white border border-[#124442]/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
               >
                  <div className="aspect-[4/3] bg-[#EDEDE6] p-4 flex items-center justify-center overflow-hidden">
                     <img src={c.image} alt={`${c.issuer}: ${c.title}`} loading="lazy" className="max-w-full max-h-full object-contain shadow-md group-hover:scale-[1.02] transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                     <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#124442]/60">{c.year}</p>
                     <h3 className="mt-1 text-[15px] font-semibold text-[#124442] leading-snug">{c.issuer}</h3>
                     <p className="mt-1 text-sm text-[#124442]/70 leading-relaxed">{c.title}</p>
                  </div>
               </button>
            ))}
         </div>
      </section>

      {/* LIGHTBOX */}
      {open !== null && (
         <div role="dialog" aria-modal="true" aria-label={ALL[open].title} className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-12" onClick={() => setOpen(null)}>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute top-6 right-6 text-white/60 hover:text-white p-2"><X size={32} /></button>
            <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + ALL.length) % ALL.length); }} className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-[#C8F16B] p-3"><ChevronLeft size={44} strokeWidth={1} /></button>
            <figure className="max-w-full max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
               <img src={ALL[open].image} alt={ALL[open].title} className="max-w-[90vw] max-h-[78vh] object-contain rounded-lg" />
               <figcaption className="mt-4 text-center text-white/80 text-sm max-w-2xl">
                  {ALL[open].issuer ? `${ALL[open].issuer} · ` : ''}{ALL[open].title}{ALL[open].year ? ` · ${ALL[open].year}` : ''}
               </figcaption>
            </figure>
            <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % ALL.length); }} className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-[#C8F16B] p-3"><ChevronRight size={44} strokeWidth={1} /></button>
         </div>
      )}

      {/* 5. CTA SECTION - Dark Theme */}
      <section className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto">
         <div className="relative rounded-[48px] p-12 md:p-20 text-center overflow-hidden shadow-2xl bg-[#0B1F1C] border border-white/5 group">
            
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#124442] via-[#0B1F1C] to-[#082220]"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.05] mix-blend-overlay"></div>
            
            {/* Hover Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8F16B]/5 rounded-full blur-[120px] group-hover:bg-[#C8F16B]/10 transition-colors duration-700 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
               <div className="mb-6 flex justify-center">
                  <ShieldCheck size={48} className="text-[#C8F16B] opacity-80" strokeWidth={1} />
               </div>

               <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 tracking-tight leading-[1.05]">
                  Recognised for Impact. <br/> Trusted for Leadership.
               </h2>
               
               <p className="text-[#F3F6F4]/60 text-lg md:text-xl mb-12 font-light leading-relaxed">
                  From governments to global institutions, Dr. Usman Zafar’s work continues to shape the future of smart economies.
               </p>
               
               <Link 
                  to={'/contact'}
                  className="px-10 py-5 bg-[#C8F16B] text-[#0B1F1C] rounded-full font-bold text-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-[#C8F16B]/20 flex items-center gap-3"
               >
                  Work With Dr. Usman <ArrowRight size={20} />
               </Link>
            </div>
         </div>
      </section>

    </div>
  );
};

export default AwardsListing;