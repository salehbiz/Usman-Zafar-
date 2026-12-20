import EngagementModel from '../components/EngagementModel';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Globe, ShieldCheck, Cpu, Building2, 
  Briefcase, Award, Mic, CheckCircle2, ChevronDown, ChevronUp, Linkedin, LayoutGrid,
  GraduationCap, BookOpen, Users
} from 'lucide-react';

const WORK_EXPERIENCE: { id: number; role: string; company: string; period: string; location: string; logo?: string; initials?: string; icon?: 'mic'; impact: string[]; skills: string[] }[] = [
  {
    id: 1,
    role: "Chief Executive Officer",
    company: "World Business Hub (WBH)",
    period: "Dec 2019 – Present",
    location: "Dubai, UAE",
    logo: "/logos/wbh.png",
    impact: [
      "Delivered a US$200M+ portfolio of government and enterprise technology programmes across 20+ countries.",
      "C-level market acceleration: helping international companies enter and scale in the UAE, GCC, Africa and emerging markets without building large sales teams.",
      "Developed PPP and BOT frameworks for national-scale smart city and infrastructure programmes, with projects secured in Kenya, Cyprus, Africa and the GCC.",
      "Advised 90+ organisations across MENA, APAC, Europe, the UK and Africa.",
      "Facilitated multi-million-dollar cross-border deals, including a EUR 6M European eCommerce transaction.",
      "Built G2G and B2B strategic alliances across 3+ continents."
    ],
    skills: ["Smart Cities Strategy", "Executive Leadership", "PPP", "BOT", "C-Level Advisory", "Global Market Expansion", "Investment & Fundraising", "Strategic Partnerships"]
  },
  {
    id: 2,
    role: "Board Advisor (Public Sector CIO Practice)",
    company: "Meridian Ventures", initials: "MV", logo: "/logos/meridian-ventures.jpg",
    period: "Oct 2026 – Present",
    location: "Dubai, UAE",
    impact: [
      "Advise Meridian's leadership on public-sector and higher-education strategy for agentic AI adoption across the GCC and MENA.",
      "Serve as Public Sector CIO advisor on technology governance, AI deployment frameworks and compliance-aligned digital transformation.",
      "Introduced and advanced opportunities with multiple universities for agentic AI deployments, supporting Meridian's expansion into education.",
      "Accelerate C-level access to government bodies, public-sector leaders and academic institutions across the region."
    ],
    skills: ["Board Advisory Services", "MENA Expansion", "Agentic AI", "Public Sector Strategy", "Technology Governance", "Higher Education"]
  },
  {
    id: 3,
    role: "Strategic Board Advisor",
    company: "HaiSaoi", initials: "HS", logo: "/logos/haisaoi.jpg",
    period: "Nov 2025 – Present",
    location: "Dublin, Ireland · Remote",
    impact: [
      "Strategic board advisor to a Human-Augmented Intelligence firm helping professional service firms turn siloed knowledge into adaptive organisations through its CERA framework.",
      "MENA market entry and international expansion strategy.",
      "AI and digital transformation advisory for service-based firms.",
      "Strategic partnerships, investor relations, go-to-market acceleration, and smart cities and public-sector advisory."
    ],
    skills: ["MENA Market Entry", "AI Strategy", "Go-to-Market", "Investor Relations", "Smart Cities", "Strategic Partnerships"]
  },
  {
    id: 4,
    role: "Independent Board Advisor & Non-Executive Director",
    company: "C Level Board Advisory Services", initials: "CL", logo: "/logos/c-level-board-advisory.jpg",
    period: "Aug 2017 – Present",
    location: "Dubai, UAE · Hybrid",
    impact: [
      "X0PA AI (Singapore): MENA expansion strategy for AI-powered recruitment.",
      "Afik Group (Northern Cyprus): Chief Strategy Officer.",
      "TR1ton Data (Austria): Smart City Advisor for the EMEA region.",
      "SkILLZ Middle East (Dubai): digital transformation and smart city initiatives.",
      "International Prime Awards: Strategic Advisor and Global Jury Member.",
      "Board Member at Baloch Royals Investment (Dubai), Microlink Networks (Dubai), Belobaba (Estonia/Dubai) and BIN SHAMIKH Group (Saudi Arabia).",
      "ICONMA USA: Regional Head, Public Sector & System Integration (GCC)."
    ],
    skills: ["Board Governance", "Non-Executive Leadership", "Market Entry", "Fundraising", "AI Strategy", "FinTech", "Smart Cities", "HR Tech"]
  },
  {
    id: 5,
    role: "Keynote Speaker & Panelist",
    company: "Global conferences and forums", icon: "mic",
    period: "Jan 2010 – Present",
    location: "EMEA",
    impact: [
      "Delivered 100+ keynotes, moderated panels and led workshops on AI, blockchain, IoT and IP, including at UN and Smart Cities Council events.",
      "Recognised as a \"Leading Smart City Expert in MENA\" at the 25th GCC Smart Government and Smart Cities Conference.",
      "Jury member for regional CIO and leadership awards."
    ],
    skills: ["Keynote Speaking", "Workshop Facilitation", "Smart Cities", "Digital Governance"]
  },
  {
    id: 6,
    role: "Advisory Board Member",
    company: "Bizmoni – AI Business Network",
    period: "Sep 2024 – Aug 2026",
    location: "Remote",
    logo: "/logos/bizmoni.png",
    impact: [
      "Advised an AI-powered business networking and deal-flow platform connecting entrepreneurs, investors and strategic partners.",
      "MENA and GCC market strategy, investor relations and strategic partnerships.",
      "Cross-border deal origination, ecosystem building and SME digital transformation."
    ],
    skills: ["Global Market Expansion", "Investor Relations", "Fundraising", "Digital Strategy", "Board of Directors"]
  },
  {
    id: 7,
    role: "Strategic Advisor",
    company: "Sriven Solutions (SRIVEN GEN AI L.L.C-FZ)",
    period: "Nov 2024 – May 2026",
    location: "Remote",
    logo: "/logos/sriven.png",
    impact: [
      "Advised a UAE-based AI and technology services firm serving governments across MENA, Africa and Central Asia.",
      "AI strategy, enterprise digital transformation and government investment portal projects in Kenya, Tajikistan and other markets.",
      "Market entry, business development, partnerships and investor relations."
    ],
    skills: ["AI Strategy", "Digital Transformation", "Government Technology", "Business Development", "Investor Relations"]
  },
  {
    id: 8,
    role: "Senior Business Advisor – MEA & APAC",
    company: "HYGEAR",
    period: "Apr 2022 – Jan 2024",
    location: "Middle East, Africa & Asia-Pacific · Remote",
    logo: "/logos/hygear.png",
    impact: [
      "Appointed Regional Director & Senior Board Advisor to expand HYGEAR's MENA and Asia-Pacific presence.",
      "Signed distribution partners in the GCC and India, with India generating significant revenue."
    ],
    skills: ["Channel Partners", "International Business Development", "Distribution Strategy"]
  },
  {
    id: 9,
    role: "Chief Executive Officer",
    company: "DUC Consulting International",
    period: "Jan 2012 – Sep 2019",
    location: "Dubai, UAE",
    logo: "/logos/duc.png",
    impact: [
      "Supported 80+ companies from the UK, US, Europe, India and Africa in entering the MENA region.",
      "Secured 100+ projects worth over US$100M.",
      "Raised US$500M+ in funding for strategic initiatives.",
      "Strategic alliances including Bin Shamikh Group (Saudi Arabia) and Aspire World."
    ],
    skills: ["Smart Cities Strategy", "Channel Partners", "C-Level Advisory", "Fundraising", "Market Entry"]
  },
  {
    id: 10,
    role: "Senior Advisor",
    company: "Locus Chain MENA",
    period: "May 2018 – May 2019",
    location: "Dubai, UAE",
    logo: "/logos/locus-chain.png",
    impact: [
      "Introduced Locus Chain's blockchain platform to the MENA region and built a network of channel partners.",
      "Led fundraising and investor relations with private and public investors.",
      "Presented the platform to public-sector officials, including at the Federal Authority for Identity and Citizenship."
    ],
    skills: ["Blockchain", "Channel Partners", "Investor Relations", "Key Account Management"]
  },
  {
    id: 11,
    role: "Regional Advisor – Middle East & Asia-Pacific",
    company: "e-takeaway.dk",
    period: "Sep 2015 – Jan 2018",
    location: "Middle East & Asia-Pacific · Remote",
    logo: "/logos/e-takeaway.png",
    impact: [
      "Led strategic expansion across the Middle East, Africa and Asia-Pacific.",
      "Established partnerships, secured investment and oversaw platform launches in new markets, including a joint-venture agreement signed in London in 2016."
    ],
    skills: ["Channel Partners", "International Business Development", "Market Launch"]
  },
  {
    id: 12,
    role: "Board Advisor",
    company: "IMEX Systems",
    period: "Aug 2015 – Dec 2017",
    location: "MENA & Asia · Hybrid",
    logo: "/logos/imex.png",
    impact: [
      "Advised a global e-Government and smart city solutions provider built around the i-Gov platform.",
      "Helped secure several multi-million-dollar public-sector engagements."
    ],
    skills: ["e-Government", "Smart Cities", "International Business Development", "Business Analysis"]
  },
  {
    id: 13,
    role: "Board Advisor",
    company: "cloudBuy PLC (UK)",
    period: "Jul 2014 – Apr 2017",
    location: "United Kingdom · Hybrid",
    logo: "/logos/cloudbuy.png",
    impact: [
      "Secured government contracts for eMarketplace and spend-analysis solutions in the Middle East.",
      "Launched UniBuy Middle East, a UK purchasing portal for the education sector, in Dubai in 2015.",
      "Signed a strategic alliance with Bin Shamikh Group to serve Saudi Arabia's public and private sectors."
    ],
    skills: ["Channel Partners", "Public Sector Sales", "eCommerce", "Regional Strategy"]
  },
  {
    id: 14,
    role: "Country Manager & Board Advisor – MENA",
    company: "]init[ AG for Digital Communication",
    period: "Feb 2012 – Jul 2014",
    location: "Abu Dhabi, UAE",
    logo: "/logos/init-ag.png",
    impact: [
      "Secured more than AED 50 million in public-sector deals across the GCC, including Abu Dhabi and Bahrain.",
      "Partnered with the Economic Department, Health Authority, ADSIC and Municipality on large-scale eGovernment and eBusiness solutions.",
      "Worked with the board on long-term strategy for public-sector digital transformation."
    ],
    skills: ["e-Government", "International Business Development", "Business Analysis", "Public Sector Sales"]
  },
  {
    id: 15,
    role: "Managing Director",
    company: "Al-Taqnyah Business Solutions",
    period: "Aug 2006 – Nov 2011",
    location: "Dubai, UAE",
    logo: "/logos/al-taqnyah.png",
    impact: [
      "Grew a start-up into a multi-million-dollar business in under three years.",
      "Led major public-sector projects for Dubai Chamber, ENOC, Abu Dhabi Judicial Department and the Ministry of Health."
    ],
    skills: ["Team Management", "Customer Relations", "IT Strategy", "Public Sector Projects"]
  },
  {
    id: 16,
    role: "Director of Information Technology",
    company: "Ajman Government",
    period: "Aug 2004 – Aug 2006",
    location: "Ajman, UAE",
    logo: "/logos/ajman-government.png",
    impact: [
      "Pioneered e-Government initiatives for the Emirate of Ajman as Chair of the IT Steering Committee.",
      "Led infrastructure and data-centre set-up and the deployment of ERP, GIS and DMS systems.",
      "Saved AED 90 million through strategic programme management and created a five-year e-Government roadmap."
    ],
    skills: ["Business Analysis", "ERP", "IT Governance", "e-Government", "Programme Management"]
  }
];

const RoleCard: React.FC<{ data: typeof WORK_EXPERIENCE[0]; isDark: boolean }> = ({ data, isDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`
        rounded-[24px] overflow-hidden transition-all duration-300 border
        ${isDark 
          ? 'bg-[#124442] border-[#C8F16B]/10 text-white shadow-lg' 
          : 'bg-white border-[#124442]/10 text-[#124442] shadow-sm hover:shadow-md'
        }
      `}
    >
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           
           <div className="flex items-center gap-5 w-full">
              {/* Logo Placeholder - Replaces Letter Avatar */}
              <div 
                className={`
                  w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border overflow-hidden p-1.5
                  ${isDark ? 'bg-white/5 border-white/10' : 'bg-[#124442]/5 border-[#124442]/10'}
                `}
              >
                {data.logo ? (
                  <img 
                    src={data.logo} 
                    alt={`${data.company} logo`}
                    className="w-full h-full object-contain opacity-90"
                    loading="lazy"
                  />
                ) : data.icon === 'mic' ? (
                  <Mic size={24} className={isDark ? 'text-[#C8F16B]' : 'text-[#124442]'} />
                ) : (
                  <span className={`text-sm font-bold tracking-wide ${isDark ? 'text-[#C8F16B]' : 'text-[#124442]'}`}>
                    {data.initials ?? data.company.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()}
                  </span>
                )}
              </div>
              
              <div className="flex-grow">
                 <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-2">
                    <div>
                        <h3 className={`text-xl font-bold leading-tight ${isDark ? 'text-white' : 'text-[#124442]'}`}>
                            {data.role}
                        </h3>
                        <p className={`text-sm font-medium mt-1 ${isDark ? 'text-white/60' : 'text-[#124442]/60'}`}>
                            {data.company}{data.location ? <span className="opacity-70"> · {data.location}</span> : null}
                        </p>
                    </div>
                    
                    <div className="flex items-center justify-between md:justify-end gap-4 mt-2 md:mt-0 w-full md:w-auto">
                        <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${isDark ? 'bg-white/10 text-[#C8F16B]' : 'bg-[#124442]/5 text-[#124442]'}`}>
                            {data.period}
                        </span>
                        
                        <button 
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-[#124442]/5 text-[#124442]'}`}
                        >
                            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Collapsible Content */}
        <div 
           className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0'}`}
        >
           <div className="overflow-hidden">
              <div className={`pt-6 border-t ${isDark ? 'border-white/10' : 'border-[#124442]/10'}`}>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Impact */}
                    <div>
                       <h4 className={`text-xs font-bold uppercase tracking-widest mb-4 ${isDark ? 'text-[#C8F16B]' : 'text-[#124442]/50'}`}>Impact & Achievements</h4>
                       <ul className="space-y-3">
                          {data.impact.map((point, i) => (
                             <li key={i} className="flex gap-3 text-sm leading-relaxed">
                                <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${isDark ? 'text-[#C8F16B]' : 'text-[#124442]'}`} />
                                <span className={isDark ? 'text-white/80' : 'text-[#124442]/80'}>{point}</span>
                             </li>
                          ))}
                       </ul>
                    </div>

                    {/* Skills */}
                    <div>
                       <h4 className={`text-xs font-bold uppercase tracking-widest mb-4 ${isDark ? 'text-[#C8F16B]' : 'text-[#124442]/50'}`}>Core Skills</h4>
                       <div className="flex flex-wrap gap-2">
                          {data.skills.map((skill, i) => (
                             <span 
                               key={i} 
                               className={`
                                 text-[11px] font-medium px-2.5 py-1 rounded-md
                                 ${isDark ? 'bg-white/5 text-white/70 border border-white/5' : 'bg-[#124442]/5 text-[#124442]/70 border border-[#124442]/5'}
                               `}
                             >
                                {skill}
                             </span>
                          ))}
                       </div>
                    </div>

                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const About: React.FC = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F6F5EF] min-h-screen pt-24 font-sans text-[#124442] overflow-x-hidden selection:bg-[#C8F16B] selection:text-[#0B1F1C]">
      
      {/* Global Ambient Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-[#124442]/[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-[#C8F16B]/[0.05] rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.02]"></div>
      </div>

      <div className="relative z-10">

        {/* 1. HERO / INTRO SECTION */}
        <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-16 lg:mb-20">
           <div className="relative w-full h-[480px] lg:h-[620px] rounded-[40px] overflow-hidden shadow-2xl animate-fade-in group">
              <img 
                  src="https://i.postimg.cc/15P7y1xH/GLY7904-(1).webp" 
                  alt="Dr. Usman Zafar" 
                  className="absolute inset-0 w-full h-full object-cover object-[center_25%] transition-transform duration-[3s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#124442]/40 mix-blend-multiply"></div>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(18,68,66,0.85) 0%, rgba(18,68,66,0.55) 50%, rgba(18,68,66,0.25) 100%)' }}></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F1C]/90 via-[#0B1F1C]/40 to-transparent"></div>

              <div className="absolute inset-0 p-8 md:p-12 lg:p-20 flex flex-col justify-center items-start z-10">
                  <div className="flex items-center gap-3 text-xs md:text-sm font-bold mb-8 uppercase tracking-widest">
                      <Link className="text-white/60 hover:text-[#C8F16B] transition-colors" to={'/'}>Home</Link>
                      <span className="text-[#C8F16B]">/</span>
                      <span className="text-white">About</span>
                  </div>
                  <h1 className="text-5xl md:text-6xl lg:text-[80px] font-semibold text-white tracking-tighter mb-6 leading-[1.05] drop-shadow-lg max-w-4xl">
                     About Dr. Usman Zafar
                  </h1>
                  <div className="flex flex-col md:flex-row gap-6 md:items-center mb-8">
                      <div className="w-12 h-1.5 bg-[#C8F16B] rounded-full hidden md:block shadow-[0_0_10px_#C8F16B]"></div>
                      <h2 className="text-xl md:text-2xl text-[#F3F6F4] font-medium tracking-wide max-w-3xl">
                         Global Strategic Advisor | Market Accelerator | Policy & AI Specialist
                      </h2>
                  </div>
                  <p className="text-lg md:text-xl text-[#F3F6F4]/80 font-light max-w-2xl leading-relaxed">
                     Advising governments and boards on navigating the complexities of the digital economy, regulatory frameworks, and global market expansion.
                  </p>
              </div>
           </div>
        </section>

        {/* 2. MAIN BIO */}
        <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-20 lg:mb-24">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              <div className="lg:col-span-5 lg:order-2">
                 <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl group">
                    <img 
                       src="https://i.postimg.cc/zGTfKh2C/image.png" 
                       alt="Strategic Consultation" 
                       className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 grayscale hover:grayscale-0"
                    />
                    <div className="absolute inset-0 border-[6px] border-white/10 rounded-[32px] pointer-events-none z-20"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#124442]/30 to-transparent opacity-60 mix-blend-multiply z-10"></div>
                 </div>
                 <div className="absolute top-10 right-10 -z-10 w-full h-full bg-[#124442]/5 rounded-[32px] transform rotate-3"></div>
              </div>
              <div className="lg:col-span-7 lg:order-1 space-y-8 text-lg text-[#124442]/80 leading-[1.8] font-light">
                 <p>
                    <strong className="font-semibold text-[#124442]">Dr. Usman Zafar</strong> advises governments, boards, and high-growth enterprises on navigating policy, capital, and technology at scale. He operates at the intersection of regulatory frameworks and market reality, providing the strategic architecture for sustainable expansion.
                 </p>
                 <p>
                    With a strategic footprint across the Middle East, Asia Pacific, and Africa, his work bridges the critical gap between high-level vision and on-the-ground execution. Whether structuring national AI frameworks, guiding cross-border investment, or advising on digital sovereignty, Dr. Zafar partners with ministries and regulators to ensure that ambition translates into measurable economic impact.
                 </p>
                 <div className="relative pl-6 border-l-2 border-[#C8F16B] py-2 my-2">
                    <p className="italic text-[#124442] font-medium text-xl">
                       "Advisory that translates policy intent into executable systems—across borders, sectors, and emerging technologies."
                    </p>
                 </div>
                 <p>
                    In an era defined by rapid disruption and geopolitical flux, he provides the structural clarity leaders need to build resilient, future-ready institutions—making long-term decisions that secure sovereignty and growth.
                 </p>
              </div>
           </div>
        </section>

        {/* 3. IMPACT HIGHLIGHTS */}
        <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-20 lg:mb-28">
           <div className="bg-white/70 backdrop-blur-xl rounded-[32px] p-10 md:p-14 border border-white/50 shadow-[0_20px_40px_-15px_rgba(18,68,66,0.08)] relative overflow-hidden group hover:shadow-[0_30px_60px_-15px_rgba(18,68,66,0.12)] transition-shadow duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-[#C8F16B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
                 {[
                    { icon: Globe, text: "Global Market Expansion & Investment Strategy" },
                    { icon: ShieldCheck, text: "Policy-Aligned Execution & Governance" },
                    { icon: Cpu, text: "AI & Digital Transformation Leadership" },
                    { icon: Building2, text: "Board-Level & Government Advisory" }
                 ].map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-5 group/item">
                       <div className="w-14 h-14 rounded-2xl bg-[#124442]/5 flex items-center justify-center text-[#124442] group-hover/item:bg-[#124442] group-hover/item:text-[#C8F16B] transition-all duration-300 shadow-sm">
                          <item.icon size={26} strokeWidth={1.5} />
                       </div>
                       <p className="text-[#124442] font-bold leading-snug pr-4 text-[17px]">{item.text}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        <div className="px-6 md:px-12 max-w-[1400px] mx-auto mb-20 lg:mb-28">
           <EngagementModel />
        </div>

        {/* 4. GLOBAL WORK EXPERIENCE SECTION */}
        <section className="px-6 md:px-12 max-w-[1400px] mx-auto mb-24 lg:mb-32">
           
           {/* A) HEADER ROW */}
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#124442]/10 pb-8">
              <div>
                 <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-[2px] bg-[#C8F16B]"></div>
                    <span className="text-[#124442] font-bold text-xs uppercase tracking-[0.2em]">PROVEN TRACK RECORD</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-semibold text-[#124442] tracking-tight">Global Work Experience</h2>
                 <p className="text-[#124442]/60 mt-4 text-lg font-light max-w-2xl">
                    25+ years across government, industry, academia, smart cities and market expansion.
                 </p>
              </div>
              
              {/* Logo Strip Placeholder */}
              <div className="flex items-center gap-3 opacity-60 grayscale hidden lg:flex">
                 <div className="px-4 py-1.5 rounded-full border border-[#124442]/20 text-xs font-bold text-[#124442]">WBH</div>
                 <div className="px-4 py-1.5 rounded-full border border-[#124442]/20 text-xs font-bold text-[#124442]">MERIDIAN</div>
                 <div className="px-4 py-1.5 rounded-full border border-[#124442]/20 text-xs font-bold text-[#124442]">HAISAOI</div>
                 <div className="px-4 py-1.5 rounded-full border border-[#124442]/20 text-xs font-bold text-[#124442]">X0PA</div>
              </div>
           </div>

           {/* B) QUICK STATS ROW */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                 { val: "US$200M+", label: "Programme Portfolio Delivered" },
                 { val: "90+", label: "Organisations Advised" },
                 { val: "20+", label: "Countries" },
                 { val: "100+", label: "Keynotes & Panels" }
              ].map((stat, i) => (
                 <div key={i} className="bg-white rounded-2xl p-6 border border-[#124442]/5 shadow-sm text-center">
                    <p className="text-3xl font-bold text-[#124442] mb-1">{stat.val}</p>
                    <p className="text-xs text-[#124442]/60 uppercase tracking-wider font-medium leading-snug">{stat.label}</p>
                 </div>
              ))}
           </div>

           {/* C) EXECUTIVE SUMMARY (Dark Panel) */}
           <div className="bg-[#124442] rounded-[32px] p-8 md:p-12 text-white shadow-xl relative overflow-hidden mb-12">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C8F16B]/5 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#124442] to-[#0B2625]"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
                 <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-2xl font-semibold text-[#C8F16B]">Executive Summary</h3>
                    <p className="text-[#F3F6F4]/80 text-lg leading-relaxed font-light">
                       <strong className="font-semibold">Dr. Usman Zafar</strong> is a board advisor, non-executive director and former public sector CIO who personally helps companies expand into new markets through C-Level Market Acceleration: direct access to government and enterprise decision-makers, an entry plan built for execution, and the partners and funding to scale without first building a local sales team. With more than 25 years across government, industry and academia, he has delivered a US$200M+ portfolio of government and enterprise technology programmes in 20+ countries, secured more than US$13 million in public-sector contracts with ]init[ AG, and advised 90+ organisations on market entry, smart cities, PPP/BOT and AI. Since October 2026 he has served as Board Advisor in Meridian Ventures' Public Sector CIO Practice. He is also CEO of World Business Hub (WBH), which delivers economic development programmes in smart cities, healthcare, infrastructure, green energy and youth development.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                       {["Smart Cities Strategy", "Capital Fundraising", "Digital Transformation"].map((tag, i) => (
                          <span key={i} className="px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold uppercase tracking-widest border border-white/10 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 bg-[#C8F16B] rounded-full"></div> {tag}
                          </span>
                       ))}
                    </div>
                 </div>
                 <div className="lg:col-span-1 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
                    <div className="space-y-6">
                       <div className="flex items-start gap-3">
                          <Award className="text-[#C8F16B] shrink-0 mt-0.5" size={24} />
                          <div>
                             <p className="text-base font-bold text-white leading-tight mb-1">Top 51 Global Smart Cities Leader</p>
                             <p className="text-xs text-white/50 uppercase tracking-widest">2019 • World Congress</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-3">
                          <Award className="text-[#C8F16B] shrink-0 mt-0.5" size={24} />
                          <div>
                             <p className="text-base font-bold text-white leading-tight mb-1">Leading Global Advisor of the Year</p>
                             <p className="text-xs text-white/50 uppercase tracking-widest">2024 • Prime Awards</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* D) EXPERIENCE TIMELINE (Alternating Cards) */}
           <div className="space-y-4 mb-12">
              {WORK_EXPERIENCE.map((role, index) => (
                 <RoleCard key={role.id} data={role} isDark={index % 2 !== 0} />
              ))}
           </div>

           {/* E) TESTIMONIAL CALLOUT (Dark Small) */}
           <div className="bg-[#0B1F1C] rounded-[24px] p-8 border border-white/5 flex flex-col items-center text-center gap-6 relative overflow-hidden mb-12">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.05]"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="flex justify-center mb-6">
                   <div className="w-12 h-12 rounded-full bg-[#124442] border border-white/10 flex items-center justify-center text-[#C8F16B]">
                      <Mic size={24} />
                   </div>
                </div>
                
                <p className="text-white/90 text-xl italic font-light leading-relaxed mb-8">
                   "Dr. Usman Zafar is an outstanding person and expert. I have the privilege to work with him under my leadership. He never stops surprising me in every positive way with his knowledge and drive. He is a must to have in every team."
                </p>
                
                <div className="flex flex-col items-center">
                   <p className="text-white font-bold text-lg">Jose Graca</p>
                   <p className="text-[#C8F16B] text-xs uppercase tracking-widest mt-1 max-w-lg">
                      Next Gen Decentralized AI Super APP Earn, Learn, Grow | AI & AGI Strategist | CPA | Advisory Board | M&A
                   </p>
                   <button 
                      onClick={() => window.open('https://www.linkedin.com/in/drusmanzafar', '_blank')}
                      className="mt-6 px-6 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#0B1F1C] transition-all flex items-center gap-2"
                   >
                      <Linkedin size={16} /> View LinkedIn
                   </button>
                </div>
              </div>
           </div>

           {/* F) ADDITIONAL EXPERTISE CARDS (NEW) */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Academic Experience */}
              <div className="bg-white rounded-[24px] p-8 border border-[#124442]/10 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                 <div>
                    <div className="w-12 h-12 rounded-xl bg-[#124442]/5 text-[#124442] flex items-center justify-center mb-6">
                       <GraduationCap size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-[#124442] mb-4">Academic Experience</h3>
                    <p className="text-[#124442]/70 leading-relaxed font-light mb-8 text-sm">
                       Dr. Usman Zafar is a senior academic advisor and educator with PhDs in Information Technology and International Trade and Business. He has taught and advised across leading universities in the UAE, Asia, and Europe, contributing to curriculum development, accreditation, and industry-aligned education.
                    </p>
                 </div>
                 <Link 
                    to={'/academic-experience'}
                    className="flex items-center gap-2 text-[#124442] font-semibold text-sm hover:text-[#1A5A59] transition-colors mt-auto"
                 >
                    View Academic Experience <ArrowRight size={16} />
                 </Link>
              </div>

              {/* Card 2: Keynotes & Conferences */}
              <div className="bg-[#124442] rounded-[24px] p-8 border border-white/10 shadow-lg flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8F16B]/10 rounded-full blur-[40px] pointer-events-none"></div>
                 <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/10 text-[#C8F16B] flex items-center justify-center mb-6">
                       <Mic size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">Keynotes & Conferences</h3>
                    <p className="text-white/70 leading-relaxed font-light mb-8 text-sm">
                       Global keynote speaker and panelist across smart cities, AI, digital policy, governance, and emerging technologies, with hundreds of engagements worldwide.
                    </p>
                 </div>
                 <Link 
                    to={'/keynotes'}
                    className="flex items-center gap-2 text-[#C8F16B] font-semibold text-sm hover:text-white transition-colors mt-auto relative z-10"
                 >
                    View Keynotes <ArrowRight size={16} />
                 </Link>
              </div>

              {/* Card 3: Advisory */}
              <div className="bg-white rounded-[24px] p-8 border border-[#124442]/10 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                 <div>
                    <div className="w-12 h-12 rounded-xl bg-[#124442]/5 text-[#124442] flex items-center justify-center mb-6">
                       <Users size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-[#124442] mb-4">Academic & Industry Advisory</h3>
                    <p className="text-[#124442]/70 leading-relaxed font-light mb-8 text-sm">
                       Bridging academia and industry through advisory roles, curriculum alignment, accreditation support, and executive guidance for institutions and innovation ecosystems.
                    </p>
                 </div>
                 <Link 
                    to={'/academic-experience'}
                    className="flex items-center gap-2 text-[#124442] font-semibold text-sm hover:text-[#1A5A59] transition-colors mt-auto"
                 >
                    Learn More <ArrowRight size={16} />
                 </Link>
              </div>

           </div>

        </section>

        {/* 5. HERO-STYLE CTA */}
        <section className="px-6 md:px-12 max-w-[1400px] mx-auto pb-24">
           <div className="relative rounded-[48px] p-12 md:p-20 text-center overflow-hidden shadow-2xl bg-[#0B1F1C] group">
               <div className="absolute inset-0 bg-gradient-to-br from-[#124442] via-[#0B1F1C] to-[#082220]"></div>
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-[0.05] mix-blend-overlay"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C8F16B]/5 rounded-full blur-[100px] group-hover:bg-[#C8F16B]/10 transition-colors duration-700 pointer-events-none"></div>

               <div className="relative z-10 flex flex-col items-center">
                 <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 tracking-tight leading-[1.1]">
                    Let’s build systems <br/> that endure.
                 </h2>
                 <p className="text-[#F3F6F4]/60 text-lg mb-10 font-light max-w-xl">
                    Partner with an advisor who bridges the gap between high-level policy and on-the-ground execution.
                 </p>
                 
                 <Link 
                    to={'/contact'}
                    className="inline-block px-10 py-5 bg-gradient-to-r from-[#C8F16B] to-[#B5DC5A] text-[#0B1F1C] rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(200,241,107,0.4)] hover:scale-105 transition-all duration-300 transform"
                 >
                    Book a Strategic Call
                 </Link>
               </div>
           </div>
        </section>

      </div>
    </div>
  );
};

export default About;