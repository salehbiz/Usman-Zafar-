import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import FinalCTA from '../components/FinalCTA';

// --- DATA DEFINITION ---
// Strictly ordered list of 70 events as requested.
const KEYNOTES_DATA = [
    {
        title: "Dubai Courts e-Notary Conference",
        description: "Under the patronage of His Highness Sheikh Maktoum bin Mohammed bin Rashid Al Maktoum, Deputy Ruler of Dubai, Al Taqnyah and Dubai Courts hosted an “e-Notary Conference” at Al Bustan Rotana Hotel, Dubai, UAE.",
        image: "/images/fL2yM3d4.webp"
    },
    {
        title: "Prime Awards Global Edition 2025 – Guest of Honour & Honouree",
        description: "Dr. Usman Zafar attended the International Prime Awards as the Guest of Honour and delivered a keynote alongside UAE Royal Family members and global dignitaries. He was honoured with the Global Advisory Distinguished Guest Honouree 2025 award for his contributions to innovation, leadership, and business transformation.",
        image: "/images/g0q61b2B.webp"
    },
    {
        title: "Royal Rapchee Entertainment – Red Carpet Welcome & Guest of Honour",
        description: "Dr. Usman Zafar received a Red Carpet Welcome as the Guest of Honour after securing $50 million in funding to support the launch of a global, family-friendly OTT platform. The ceremony took place at Dusit Thani Dubai in March 2025, recognising his key role in structuring the investment.",
        image: "/images/Vv5rSSB3.webp"
    },
    {
        title: "UAE–China Chamber of Commerce – AI & FinTech Forum Panelist",
        description: "Dr. Usman participated as a panelist at the Artificial Intelligence FinTech Forum, discussing Regulatory Frameworks for Inclusive FinTech: Balancing Innovation and Protection. He highlighted policy approaches enabling innovation while ensuring consumer trust.",
        image: "/images/MKMfqQGv.webp"
    },
    {
        title: "Innovation Provider of the Year – UAE & Venezuela Joint Ceremony",
        description: "Dr. Usman received the Innovation Provider of the Year Award for World Business Hub (WBH), presented by H.E. Sheikh Isa Al-Muallah and the Ambassador of Venezuela. The award recognised his contributions to innovation and market expansion initiatives.",
        image: "/images/63pTS7SW.webp"
    },
    {
        title: "Kenya Delegations – Smart Cities, Digital Transformation & National Projects",
        description: "During his official visits to Kenya, Dr. Usman delivered keynote briefings to government leaders, universities, and county officials on Smart Cities frameworks, national infrastructure planning, blockchain centres of excellence, and multi-million-dollar development projects. His engagements included collaborations with KCA University, Murang’a County, Nairobi Governor’s Office, and national strategic programmes.",
        image: "/images/4yh4kp1J.webp"
    },
    {
        title: "Future IT Summit",
        description: "Dr. Usman Zafar was honoured to Chair the Panel discussion at Future IT Summit to talk about “GCC Organizations’ Digital Transformation Readiness Roadmap and How prepared are we?” at Burj Al Arab.",
        image: "/images/tRLW15wv.webp"
    },
    {
        title: "3rd Government Organisation Websites Global Competitiveness Strategy Development Conference",
        description: "Dr. Usman Zafar presenting “Technology, Innovation and Lateral Thinking for Web Services” and leading the panel discussion “Use of Social Media for eGovernment Services” during the 3rd GCC Government Organization Websites Global Competitiveness Conference at Radisson SAS Hotel Dubai.",
        image: "/images/cCYK7p2k.webp"
    },
    {
        title: "2nd Annual Customer Engagement Technology with e-Government Conference",
        description: "Dr. Usman Zafar presenting “e-Government Transformation to Mobile Government: Opportunities & Challenges” as a keynote speaker at CET Middle Conference at the Address Hotel Dubai, UAE.",
        image: "/images/Dw5ScdjG.webp"
    },
    {
        title: "Open Data Forum by Emirates ID & United Nations Abu Dhabi",
        description: "Dr. Usman Zafar presenting “Open Data Strategies” as a speaker and moderating the distinguished panelist session during the 1st Open Data Forum organised by Emirates ID & United Nations at Ritz Carlton Hotel, Abu Dhabi, UAE.",
        image: "/images/PxvNTGXj.webp"
    },
    {
        title: "GCC Fatal and Horrific Accidents Prevention Conference",
        description: "Dr. Usman Zafar presenting “How to Implement Highly Effective Safety Strategies and Initiatives” at the Burj Al Arab Hotel Dubai, UAE.",
        image: "/images/0y5QrKkw.webp"
    },
    {
        title: "Ajman University International Conference on Trends for Information Technology and Applications",
        description: "Dr. Usman Zafar and Mr. Abdulraheem, IT Director Dubai Courts, jointly presenting the Dubai Courts eNotary Case Study at Ajman University, UAE.",
        image: "/images/76zPjgVp.webp"
    },
    {
        title: "UAE Government e-Services Marketing Strategy Conference – Burj Al Arab",
        description: "Dr. Usman Zafar presenting “Developing e-Government Marketing Capabilities” and leading panel discussions on benchmarking citizen engagement success and failure criteria.",
        image: "/images/k50qN2mj.webp"
    },
    {
        title: "Royal Returns Investment – Grand Inauguration Guest of Honour",
        description: "Dr. Usman Zafar served as Guest of Honour and received the Leading Global Advisor of the Year 2024 award.",
        image: "/images/DypVdSQd.webp"
    },
    {
        title: "Datamatix GITEX Conference – Government Social Media",
        description: "Dr. Usman Zafar presenting “Government Social Media – Global Trends and its Impact”.",
        image: "/images/WzSsS3fR.webp"
    },
    {
        title: "VVS Estate Academy Launch – Red Carpet Welcome",
        description: "Dr. Usman Zafar participated in the VVS Estate Academy launch and media briefing.",
        image: "/images/TwtQMDP8.webp"
    },
    {
        title: "HCT Dubai – Future Smart Cities Keynote",
        description: "Dr. Usman Zafar delivered a keynote on Technology Transformation and Future Smart Cities.",
        image: "/images/jjX4P7PS.webp"
    },
    {
        title: "Smart Government & Smart City Conference – Burj Al Arab",
        description: "Panel discussion with senior ICT and government leaders.",
        image: "/images/rFFVs1Kr.webp"
    },
    {
        title: "eGovernment Programme in Judicial Legislation, e-Notary & e-Justice",
        description: "Dr. Usman Zafar presenting “Key Challenges in eCourts Systems”.",
        image: "/images/bvb8WLBP.webp"
    },
    {
        title: "Datamatix GITEX Conference – Web 2.0 & Semantic Web 3.0",
        description: "",
        image: "/images/3J59MY8J.webp"
    },
    {
        title: "Launch of Properties Guild with Taqnyah",
        description: "",
        image: "/images/C5rWzfQL.webp"
    },
    {
        title: "17th GCC e-Government and e-Services Conference",
        description: "",
        image: "/images/023TvDSB.webp"
    },
    {
        title: "Manipal / IEEE Conference on Technology Management",
        description: "",
        image: "/images/V6YTgRyb.webp"
    },
    {
        title: "10th GCC Government Excellence Services Conference",
        description: "",
        image: "/images/dVrxKXw2.webp"
    },
    {
        title: "GCC e-Tourism Development Conference",
        description: "",
        image: "/images/J0spYYp8.webp"
    },
    {
        title: "9th Leading CEO Conference – Burj Al Arab",
        description: "",
        image: "/images/cJTTxGjY.webp"
    },
    {
        title: "Under Secretaries and Directors Leadership Conference",
        description: "",
        image: "/images/8cfbmJCc.webp"
    },
    {
        title: "3rd GCC Government Corporate & Media Communication Conference",
        description: "",
        image: "/images/PfBGs11G.webp"
    },
    {
        title: "19th GCC e-Government and e-Services Conference",
        description: "",
        image: "/images/pT4SvthG.webp"
    },
    {
        title: "GCC Government & Private Sector Knowledge Management Conference",
        description: "",
        image: "/images/sDFL0sRD.webp"
    },
    {
        title: "M-Government Conference Dubai",
        description: "",
        image: "/images/gJCg5qQT.webp"
    },
    {
        title: "ID World Conference Abu Dhabi",
        description: "",
        image: "/images/MKb9PBDY.webp"
    },
    {
        title: "Datamatix GITEX Conference – Big Data & Analytics",
        description: "",
        image: "/images/tg7D4MHN.webp"
    },
    {
        title: "CPI Big Data Symposium",
        description: "",
        image: "/images/jdZzn4cM.webp"
    },
    {
        title: "Avaya Video Conferencing & Mobility Roadshow",
        description: "",
        image: "/images/Bv1Dy90R.webp"
    },
    {
        title: "20th GCC eGovernment & eServices Conference",
        description: "",
        image: "/images/tJDVP93d.webp"
    },
    {
        title: "11th Government & Business Leading CEO Conference",
        description: "",
        image: "/images/9fTRbdP5.webp"
    },
    {
        title: "6th GCC Smart Government & Cities Portals Conference",
        description: "",
        image: "/images/y6nJLYRN.webp"
    },
    {
        title: "4th UAE Leading Government Executives Conference",
        description: "",
        image: "/images/W4Mzg2jc.webp"
    },
    {
        title: "4th GCC Municipalities & Smart Cities Conference",
        description: "",
        image: "/images/VvNkxnt1.webp"
    },
    {
        title: "3rd Smart Government & City Conference",
        description: "",
        image: "/images/t464GXsN.webp"
    },
    {
        title: "Smart Cities & Smart Governance Conference – Qatar",
        description: "",
        image: "/images/3RtKFNqK.webp"
    },
    {
        title: "Global Innovation Summit – Jumeirah Beach Hotel",
        description: "",
        image: "/images/TYzT9ZtV.webp"
    },
    {
        title: "3rd Annual Critical Communications Conference",
        description: "",
        image: "/images/vTxpxmFk.webp"
    },
    {
        title: "21st GCC Government & Smart Services Conference",
        description: "",
        image: "/images/WpQ4WF3z.webp"
    },
    {
        title: "14th GCC Smart Government Customer Care Excellence Conference",
        description: "",
        image: "/images/gJxY4mbt.webp"
    },
    {
        title: "5th GCC Government Future Leaders Conference",
        description: "",
        image: "/images/Gp2rhd27.webp"
    },
    {
        title: "5th GCC Municipalities & Smart Cities Conference",
        description: "",
        image: "/images/RVBBJchp.webp"
    },
    {
        title: "3rd M2M Middle East Forum",
        description: "",
        image: "/images/YCXKPZ3L.webp"
    },
    {
        title: "15th GCC Smart Government Customer Care Excellence Conference",
        description: "",
        image: "/images/BvX9fp7v.webp"
    },
    {
        title: "IQPC Biometric Conference",
        description: "",
        image: "/images/fy71fryL.webp"
    },
    {
        title: "6th GCC Smart Municipalities Conference",
        description: "",
        image: "/images/7YVpCdjF.webp"
    },
    {
        title: "Nationals Working in Private Sector Conference",
        description: "",
        image: "/images/vmpjFs6x.webp"
    },
    {
        title: "23rd GCC Smart Cities & Smart Government Conference",
        description: "",
        image: "/images/DwNpLT66.webp"
    },
    {
        title: "7th GCC Municipalities & Smart Cities Conference",
        description: "",
        image: "/images/W3L9YwQY.webp"
    },
    {
        title: "Al Ain SME Expo Forum",
        description: "",
        image: "/images/65jMxXkG.webp"
    },
    {
        title: "CEO Klub Investment Forum Dubai",
        description: "",
        image: "/images/t48D7zCg.webp"
    },
    {
        title: "20th GCC Green HR Management Conference",
        description: "",
        image: "/images/fLfv2n7y.webp"
    },
    {
        title: "CIO 200 Awards",
        description: "",
        image: "/images/7ZJnvT1g.webp"
    },
    {
        title: "Blockchain Investment Conference",
        description: "",
        image: "/images/W38MmmjG.webp"
    },
    {
        title: "24th GCC Smart Cities & Smart Government Conference",
        description: "",
        image: "/images/Hx6y8p4Q.webp"
    },
    {
        title: "5G MENA Conference",
        description: "",
        image: "/images/Nf9HLvyX.webp"
    },
    {
        title: "18th GCC HR Transformation Conference",
        description: "",
        image: "/images/6Q07F9PP.webp"
    },
    {
        title: "17th GCC Customer Care Conference",
        description: "",
        image: "/images/KcV16p06.webp"
    },
    {
        title: "Global Online Shopping Portals & GCC Retail Conference",
        description: "",
        image: "/images/GmnH28w5.webp"
    },
    {
        title: "Innovation Conference – Federal Authority of Identity & Citizenship",
        description: "",
        image: "/images/DZ0zD1Lb.webp"
    },
    {
        title: "8th Smart City Expo",
        description: "",
        image: "/images/mZ0QYrWp.webp"
    },
    {
        title: "26th GCC Smart Government & Smart City Conference",
        description: "",
        image: "/images/nrG50y23.webp"
    },
    {
        title: "25th GCC Smart Government & Smart Cities Conference",
        description: "",
        image: "/images/s2GNtQKH.webp"
    },
    {
        title: "17th GCC Human Resources Conference",
        description: "",
        image: "/images/Jn1jjSyX.webp"
    }
];

const KeynotesListing: React.FC = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#F6F5EF] min-h-screen font-sans text-[#124442] selection:bg-[#C8F16B] selection:text-[#0B1F1C]">
            
            {/* 1. HERO SECTION - Full Bleed / Dark */}
            <section className="relative w-full h-[60vh] min-h-[500px] flex items-end justify-start overflow-hidden">
                {/* Background Image */}
                <img 
                    src="/images/gJCg5qQT.webp" 
                    alt="Keynote Stage" 
                    className="absolute inset-0 w-full h-full object-cover z-0"
                />
                
                {/* Premium Dark Gradient Overlay */}
                <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(180deg, rgba(18,68,66,0.3) 0%, rgba(11,31,28,0.95) 100%)' }}></div>
                <div className="absolute inset-0 bg-[#0B1F1C]/20 z-10 mix-blend-multiply"></div>

                {/* Content */}
                <div className="relative z-20 w-full px-6 md:px-12 max-w-[1400px] mx-auto mb-16 animate-fade-in">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                        <div>
                            {/* Breadcrumb */}
                            <div className="flex items-center gap-3 mb-6 text-sm font-medium tracking-wide">
                                <Link className="text-white/60 hover:text-white transition-colors" to={'/'}>Home</Link>
                                <ArrowRight size={12} className="text-[#C8F16B]" />
                                <span className="text-[#C8F16B]">Keynotes</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-semibold text-white tracking-tighter mb-4 leading-[1.05] drop-shadow-2xl">
                                Keynotes & <br/> Conferences
                            </h1>
                            <p className="text-xl text-[#F3F6F4]/80 font-light max-w-2xl leading-relaxed">
                                Selected engagements, panels, awards, and keynote appearances.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. SEQUENTIAL EVENT LISTING - Alternating Sections */}
            <div className="flex flex-col">
                {KEYNOTES_DATA.map((event, index) => {
                    const isDark = index % 2 !== 0; // Alternate light/dark
                    return (
                        <section 
                            key={index} 
                            className={`py-20 lg:py-24 px-6 md:px-12 border-b border-[#124442]/5 ${isDark ? 'bg-[#0B1F1C] text-white' : 'bg-[#F6F5EF] text-[#124442]'}`}
                        >
                            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                                {/* Visual Side - Order Alternates */}
                                <div className={`relative ${isDark ? 'lg:order-2' : ''}`}>
                                    <div className="aspect-[16/9] lg:aspect-[4/3] rounded-[32px] overflow-hidden shadow-xl relative group">
                                        <img 
                                            src={event.image} 
                                            alt={event.title} 
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                        />
                                        <div className={`absolute inset-0 transition-opacity duration-500 ${isDark ? 'bg-black/20 group-hover:bg-transparent' : 'bg-[#124442]/10 group-hover:bg-transparent'}`}></div>
                                        
                                        {/* Floating Number */}
                                        <div className="absolute top-6 left-6 w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border border-white/20 flex items-center justify-center font-bold text-lg shadow-lg">
                                            <span className="text-white">{index + 1}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Text Content Side */}
                                <div className={`flex flex-col justify-center ${isDark ? 'lg:order-1' : ''}`}>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className={`w-10 h-[2px] ${isDark ? 'bg-[#C8F16B]' : 'bg-[#124442]'}`}></div>
                                        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${isDark ? 'text-[#C8F16B]' : 'text-[#124442]/60'}`}>
                                            Event Highlight
                                        </span>
                                    </div>

                                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-8 leading-[1.1] tracking-tight">
                                        {event.title}
                                    </h2>

                                    {event.description && (
                                        <p className={`text-lg leading-[1.7] font-light mb-8 ${isDark ? 'text-[#F3F6F4]/70' : 'text-[#124442]/80'}`}>
                                            {event.description}
                                        </p>
                                    )}

                                    {/* Optional Gallery/Action Button placeholder if needed */}
                                    {/* <button className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b pb-1 w-fit transition-all ${isDark ? 'text-white border-white/30 hover:border-[#C8F16B] hover:text-[#C8F16B]' : 'text-[#124442] border-[#124442]/20 hover:border-[#124442]'}`}>
                                        View Gallery <ArrowUpRight size={16} />
                                    </button> */}
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>

            {/* 3. CTA SECTION - Dark Premium */}
            <FinalCTA />

        </div>
    );
};

export default KeynotesListing;