import React from 'react';
import { Linkedin, Youtube, Facebook, Instagram, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import NewsletterSignup from './NewsletterSignup';

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const TikTokIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
);

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/drusmanzafar', icon: <Linkedin size={18}/> },
  { label: 'YouTube', href: 'https://www.youtube.com/@drusmansofficial', icon: <Youtube size={18}/> },
  { label: 'Instagram', href: 'https://www.instagram.com/dr_usmanzafar', icon: <Instagram size={18}/> },
  { label: 'Facebook', href: 'https://www.facebook.com/usman.zafar.54966', icon: <Facebook size={18}/> },
  { label: 'X', href: 'https://x.com/drusmanzafar', icon: <XIcon/> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@usmanzafar583', icon: <TikTokIcon/> },
];


const Footer: React.FC = () => {
  const { pathname } = useLocation();
  // Pages that already show their own sign-up box
  const hasOwnSignup = /^\/(execution-brief|newsletter|books\/|blogs($|\/)|insights($|\/))/.test(pathname);

  return (
    <footer className="px-6 pb-6 bg-[#0E2A25]">
      {!hasOwnSignup && (
        <div className="max-w-[1560px] mx-auto pt-6 mb-6">
          <NewsletterSignup />
        </div>
      )}
      <div className="bg-[#0B1F1C] border border-white/5 rounded-[40px] px-8 py-20 lg:px-20 lg:py-24 relative overflow-hidden">
        
        {/* Subtle texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.03]"></div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 relative z-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <h3 className="text-2xl font-semibold tracking-tight text-white">usmanzafar.com</h3>
            <p className="text-[#F3F6F4]/60 leading-relaxed max-w-xs font-light">
              Board advisor and C-level market accelerator helping companies, investors and governments enter new markets and grow worldwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
                {SOCIALS.map(({ href, label, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener me" aria-label={label} title={label} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C8F16B] hover:border-[#C8F16B] transition-all">{icon}</a>
                ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1" aria-label="Verified identifiers">
              <a href="https://orcid.org/0009-0009-7695-615X" target="_blank" rel="noopener me" title="ORCID iD 0009-0009-7695-615X" className="inline-flex items-center gap-2 rounded-full border border-white/10 pl-1.5 pr-3 py-1.5 text-xs text-white/60 hover:text-[#C8F16B] hover:border-[#C8F16B] transition-all">
                <svg width="18" height="18" viewBox="0 0 256 256" aria-hidden="true"><circle cx="128" cy="128" r="128" fill="#A6CE39"/><g fill="#fff"><rect x="70" y="105" width="20" height="95"/><circle cx="80" cy="73" r="13"/><path d="M112 105h42c40 0 57 28 57 47.5 0 21-16.5 47.5-56.5 47.5H112zm20 77h21.5c30.5 0 37.5-23 37.5-29.5 0-11-7-29.5-37-29.5h-22z"/></g></svg>
                ORCID 0009-0009-7695-615X
              </a>
              <a href="https://www.wikidata.org/wiki/Q143306185" target="_blank" rel="noopener me" title="Wikidata Q143306185" className="inline-flex items-center gap-2 rounded-full border border-white/10 pl-2 pr-3 py-1.5 text-xs text-white/60 hover:text-[#C8F16B] hover:border-[#C8F16B] transition-all">
                <svg width="20" height="12" viewBox="0 0 30 18" aria-hidden="true"><g><rect x="0" y="0" width="2.5" height="18" fill="#990000"/><rect x="4" y="0" width="2.5" height="18" fill="#990000"/><rect x="8" y="0" width="5" height="18" fill="#339966"/><rect x="15" y="0" width="5" height="18" fill="#339966"/><rect x="22" y="0" width="2.5" height="18" fill="#006699"/><rect x="26" y="0" width="1.5" height="18" fill="#006699"/><rect x="28.5" y="0" width="1.5" height="18" fill="#006699"/></g></svg>
                Wikidata Q143306185
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <nav aria-label="Board advisory" className="lg:col-span-3">
            <h4 className="text-sm font-medium mb-6 text-[#C8F16B] uppercase tracking-widest">Board Advisory</h4>
            <ul className="space-y-4 text-[#F3F6F4]/60 font-light">
              <li><Link to="/board-advisory" className="hover:text-white transition-colors">Board Advisory Platform</Link></li>
              <li><Link to="/board-advisor-dubai" className="hover:text-white transition-colors">Board Advisor in Dubai</Link></li>
              <li><Link to="/saudi-arabia-market-entry" className="hover:text-white transition-colors">Saudi Arabia Market Entry</Link></li>
              <li><Link to="/gcc-market-entry" className="hover:text-white transition-colors">GCC Market Entry</Link></li>
              <li><Link to="/non-executive-director-uae" className="hover:text-white transition-colors">Non-Executive Director</Link></li>
              <li><Link to="/fractional-cso-mena" className="hover:text-white transition-colors">Fractional CSO</Link></li>
              <li><Link to="/ppp-bot-advisory" className="hover:text-white transition-colors">PPP &amp; BOT Advisory</Link></li>
              <li><Link to="/board-engagements" className="hover:text-white transition-colors">Board Engagements</Link></li>
            </ul>
          </nav>

          {/* Links Column 2 */}
          <nav aria-label="Services and insights" className="lg:col-span-3">
            <h4 className="text-sm font-medium mb-6 text-[#C8F16B] uppercase tracking-widest">Services &amp; Insights</h4>
            <ul className="space-y-4 text-[#F3F6F4]/60 font-light">
              <li><Link to="/services" className="hover:text-white transition-colors">All Services</Link></li>
              <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link to="/pages/artificial-intelligence-advisory" className="hover:text-white transition-colors">AI Advisory</Link></li>
              <li><Link to="/pages/smart-cities-strategic-advisory" className="hover:text-white transition-colors">Smart Cities</Link></li>
              <li><Link to="/pages/fund-raising-services" className="hover:text-white transition-colors">Fundraising</Link></li>
              <li><Link to="/keynotes" className="hover:text-white transition-colors">Keynotes</Link></li>
              <li><Link to="/blogs" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/execution-brief" className="hover:text-white transition-colors">The Execution Brief</Link></li>
              <li><Link to="/books" className="hover:text-white transition-colors">Books</Link></li>
              <li><Link to="/media" className="hover:text-white transition-colors">Media &amp; Press</Link></li>
              <li><Link to="/youtube" className="hover:text-white transition-colors">Videos</Link></li>
              <li><Link to="/awards" className="hover:text-white transition-colors">Awards</Link></li>
            </ul>
          </nav>

          {/* Contact Column */}
          <div className="lg:col-span-2">
             <h4 className="text-sm font-medium mb-6 text-[#C8F16B] uppercase tracking-widest">Contact</h4>
             <address className="not-italic space-y-4 text-[#F3F6F4]/60 font-light">
               <p>World Business Hub<br />Churchill Tower, Business Bay<br />Dubai, UAE</p>
               <p>London, UK</p>
               <p><a href="mailto:advisor@usmanzafar.com" className="hover:text-white transition-colors break-all">advisor@usmanzafar.com</a></p>
               <p className="pt-2">
                 <Link to="/contact" className="text-white border-b border-white/20 pb-1 hover:border-[#C8F16B] transition-colors inline-flex items-center gap-2">
                   Get in Touch <ArrowUpRight size={14} />
                 </Link>
               </p>
             </address>
          </div>

        </div>

        <div className="max-w-[1400px] mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-center md:justify-end items-center text-xs text-[#F3F6F4]/30 mt-12 relative z-10 font-medium tracking-wide">
          <div className="flex gap-8">
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;