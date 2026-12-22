import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';

/**
 * "Why Dr. Usman, not a large consultancy": the differentiation block placed
 * high on the home page so a visitor gets the answer in seconds.
 */
const CONTRASTS = [
  {
    topic: 'Who does the work',
    them: 'A partner sells it. Junior teams deliver it.',
    me: 'Dr. Usman leads every mandate personally, from first meeting to final signature.',
  },
  {
    topic: 'Where it ends',
    them: 'The engagement ends with a report.',
    me: 'He stays in the room until the deal is signed and the system works.',
  },
  {
    topic: 'Access',
    them: 'Relationships have to be built first.',
    me: '20+ years of direct access to governments, boards and C-level decision makers.',
  },
  {
    topic: 'Speed and cost',
    them: 'Large teams, long timelines, high fees.',
    me: 'Senior-led and lean. Faster decisions at a fraction of the cost.',
  },
];

const PROOF = [
  { value: '60+', label: 'board engagements' },
  { value: '100+', label: 'transformation programmes' },
  { value: '20+', label: 'years advising governments' },
  { value: '3', label: 'published books' },
];

const EXPERTISE = ['PPP / BOT structuring', 'Smart Cities & Digital Twins', 'AI Strategy', 'Market Entry & Investment'];

const WhyWorkWithUs: React.FC = () => {
  return (
    <section aria-labelledby="why-usman-heading" className="bg-[#0B1F1C] text-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8F16B]">Why Dr. Usman</p>
        <h2 id="why-usman-heading" className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] max-w-[820px]">
          Senior judgement, personally delivered. Not a large consultancy.
        </h2>
        <p className="mt-5 text-lg text-white/70 max-w-[720px] leading-relaxed">
          You get the person whose name is on the work, with the access and experience to move it from strategy to signature.
        </p>

        {/* Contrast table */}
        <div className="mt-12 rounded-[28px] border border-white/10 overflow-hidden">
          <div className="hidden md:grid grid-cols-[200px_1fr_1fr] bg-white/[0.04] text-xs font-semibold uppercase tracking-[0.18em]">
            <div className="px-6 py-4 text-white/50"></div>
            <div className="px-6 py-4 text-white/50">Large consultancy</div>
            <div className="px-6 py-4 text-[#C8F16B]">Dr. Usman Zafar</div>
          </div>
          {CONTRASTS.map((c) => (
            <div key={c.topic} className="grid grid-cols-1 md:grid-cols-[200px_1fr_1fr] border-t border-white/10 first:border-t-0 md:first:border-t">
              <div className="px-6 pt-6 md:py-6 text-sm font-semibold text-white">{c.topic}</div>
              <div className="px-6 pt-3 md:py-6 flex gap-3 text-white/55">
                <X size={18} className="mt-0.5 shrink-0 text-white/35" aria-hidden="true" />
                <span><span className="sr-only">Large consultancy: </span>{c.them}</span>
              </div>
              <div className="px-6 pt-3 pb-6 md:py-6 flex gap-3 bg-[#C8F16B]/[0.06]">
                <Check size={18} className="mt-0.5 shrink-0 text-[#C8F16B]" aria-hidden="true" />
                <span className="text-white"><span className="sr-only">Dr. Usman Zafar: </span>{c.me}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Proof */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {PROOF.map((p, i) => (
            <div key={p.label} className={`lg:px-8 first:lg:pl-0 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}>
              <dd className="text-4xl font-semibold tracking-tight text-[#C8F16B]">{p.value}</dd>
              <dt className="mt-1 text-sm text-white/70">{p.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <ul className="flex flex-wrap gap-3" aria-label="Areas of expertise">
            {EXPERTISE.map((e) => (
              <li key={e} className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/80">{e}</li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C8F16B] text-[#0B1F1C] font-bold hover:bg-white transition-colors shrink-0"
          >
            Book a Strategic Call
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
