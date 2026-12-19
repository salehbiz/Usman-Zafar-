import React from 'react';
import { Linkedin, Youtube, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import NewsletterSignup from './NewsletterSignup';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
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
              Board advisor and C-level market accelerator helping companies, investors and governments grow across the GCC, MENA, Africa and Asia Pacific.
            </p>
            <div className="flex gap-4 pt-4">
                <a href="https://www.linkedin.com/in/drusmanzafar" target="_blank" rel="noopener me" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C8F16B] hover:border-[#C8F16B] transition-all"><Linkedin size={18}/></a>
                <a href="https://www.youtube.com/@drusmansofficial" target="_blank" rel="noopener me" aria-label="YouTube" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C8F16B] hover:border-[#C8F16B] transition-all"><Youtube size={18}/></a>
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

        <div className="max-w-[1400px] mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-[#F3F6F4]/30 mt-12 relative z-10 font-medium tracking-wide">
          <p>© {year} Dr. Usman Zafar. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;