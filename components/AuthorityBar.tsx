import React from 'react';

/** Headline proof shown directly under the home page hero. */
const STATS = [
  { value: 'US$200M+', label: 'programme value delivered' },
  { value: '100+', label: 'transformation programmes led' },
  { value: '90+', label: 'organisations advised' },
  { value: '20+', label: 'countries' },
];

/**
 * inHero: compact strip pinned to the bottom of the hero on tablet and desktop, so it is visible without scrolling.
 * Otherwise: full band shown under the hero on phones.
 */
const AuthorityBar: React.FC<{ inHero?: boolean }> = ({ inHero = false }) => (
  <section
    aria-label="Track record"
    className={inHero
      ? 'hidden sm:block relative z-20 w-full bg-[#0B1F1C]/85 backdrop-blur-md border-t border-white/10'
      : 'sm:hidden bg-[#0B1F1C] border-t border-white/10'}
  >
    <div className={`max-w-[1450px] mx-auto px-6 md:px-12 lg:px-16 ${inHero ? 'py-6 lg:py-7' : 'py-10'}`}>
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6">
        {STATS.map((s, i) => (
          <div key={s.label} className={`lg:px-8 first:lg:pl-0 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}>
            <dd className={`${inHero ? 'text-3xl lg:text-4xl' : 'text-3xl'} font-semibold tracking-tight text-[#C8F16B]`}>{s.value}</dd>
            <dt className="mt-1 text-sm text-white/70">{s.label}</dt>
          </div>
        ))}
      </dl>
      {!inHero && (
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-white/50">
          Former public sector CIO <span aria-hidden="true">·</span> Board advisor <span aria-hidden="true">·</span> Author of three books
        </p>
      )}
    </div>
  </section>
);

export default AuthorityBar;
