import React from 'react';

/** Organisations Dr. Zafar has served as executive, board member or advisor (logos from /public/logos). */
const LOGOS = [
  { src: '/logos/meridian-ventures.jpg', name: 'Meridian Ventures' },
  { src: '/logos/cloudbuy.png', name: 'cloudBuy PLC' },
  { src: '/logos/init-ag.png', name: ']init[ AG' },
  { src: '/logos/al-taqnyah.png', name: 'Al-Taqnyah Business Solutions' },
  { src: '/logos/imex.png', name: 'IMEX Systems' },
  { src: '/logos/locus-chain.png', name: 'Locus Chain' },
  { src: '/logos/bizmoni.png', name: 'Bizmoni' },
  { src: '/logos/hygear.png', name: 'HYGEAR' },
  { src: '/logos/sriven.png', name: 'Sriven Solutions' },
  { src: '/logos/duc.png', name: 'DUC Consulting International' },
];

const LogoBar: React.FC = () => (
  <section aria-labelledby="logo-bar-heading" className="bg-[#F6F5EF] px-6 md:px-12 pt-16 md:pt-20">
    <div className="max-w-[1400px] mx-auto">
      <h2 id="logo-bar-heading" className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#124442]/50 mb-8">
        Organisations he has led, served and advised
      </h2>
      <ul className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-4 items-center">
        {LOGOS.map(l => (
          <li key={l.src} className="flex items-center justify-center h-16 md:h-20 rounded-2xl bg-white border border-[#124442]/5 px-3">
            <img
              src={l.src}
              alt={l.name}
              title={l.name}
              loading="lazy"
              className="max-h-12 md:max-h-14 max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition"
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default LogoBar;
