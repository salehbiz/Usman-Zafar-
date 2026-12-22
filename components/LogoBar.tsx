import React from 'react';

/** Boards and leadership roles, shown as a slow scrolling band of logo + name + role. */
const ROLES = [
  { src: '/logos/meridian-ventures.jpg', name: 'Meridian Ventures', role: 'Board Advisor' },
  { src: '/logos/cloudbuy.png', name: 'cloudBuy PLC', role: 'Board Advisor' },
  { src: '/logos/init-ag.png', name: ']init[ AG', role: 'Country Manager & Board Advisor' },
  { src: '/logos/al-taqnyah.png', name: 'Al-Taqnyah', role: 'Managing Director' },
  { src: '/logos/imex.png', name: 'IMEX Systems', role: 'Board Advisor' },
  { src: '/logos/haisaoi.jpg', name: 'HaiSaoi', role: 'Strategic Board Advisor' },
  { src: '/logos/bizmoni.png', name: 'Bizmoni', role: 'Advisory Board Member' },
  { src: '/logos/hygear.png', name: 'HYGEAR', role: 'Senior Business Advisor' },
  { src: '/logos/sriven.png', name: 'Sriven Solutions', role: 'Strategic Advisor' },
  { src: '/logos/locus-chain.png', name: 'Locus Chain', role: 'Senior Advisor' },
  { src: '/logos/duc.png', name: 'DUC Consulting', role: 'Chief Executive Officer' },
];

const Item: React.FC<{ r: typeof ROLES[number]; dup?: boolean }> = ({ r, dup }) => (
  <li
    aria-hidden={dup || undefined}
    className={`${dup ? 'uz-dup ' : ''}flex items-center gap-4 shrink-0 pl-2 pr-7 py-2 rounded-full bg-white/[0.04] border border-white/10`}
  >
    <span className="w-12 h-12 rounded-full overflow-hidden bg-white ring-2 ring-[#C8F16B]/30 shrink-0 flex items-center justify-center p-1.5">
      <img src={r.src} alt={dup ? '' : r.name} loading="lazy" className="max-w-full max-h-full object-contain rounded-full" />
    </span>
    <span className="flex flex-col leading-tight">
      <span className="text-white font-semibold text-[15px] whitespace-nowrap">{r.name}</span>
      <span className="text-white/50 text-xs whitespace-nowrap">{r.role}</span>
    </span>
  </li>
);

const LogoBar: React.FC = () => (
  <section aria-labelledby="logo-bar-heading" className="relative bg-[#0B1F1C] py-14 md:py-16 overflow-hidden">
    <style>{`
      @keyframes uz-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .uz-marquee { animation: uz-marquee 60s linear infinite; }
      .uz-marquee:hover { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) {
        .uz-marquee { animation: none; flex-wrap: wrap; justify-content: center; width: 100% !important; padding: 0 1.5rem; }
        .uz-dup { display: none !important; }
      }
    `}</style>
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
      <div>
        <span className="text-[#C8F16B] font-bold text-[10px] uppercase tracking-[0.25em]">Track record</span>
        <h2 id="logo-bar-heading" className="mt-2 text-2xl md:text-3xl font-semibold text-white tracking-tight">Boards and leadership roles</h2>
      </div>
      <p className="text-white/50 text-sm md:text-right max-w-md">Executive, board and advisory roles across technology, government and investment.</p>
    </div>
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#0B1F1C] to-transparent z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#0B1F1C] to-transparent z-10" />
      <ul className="uz-marquee flex gap-4 w-max">
        {ROLES.map(r => <Item key={r.name} r={r} />)}
        {ROLES.map(r => <Item key={'dup-' + r.name} r={r} dup />)}
      </ul>
    </div>
  </section>
);

export default LogoBar;
