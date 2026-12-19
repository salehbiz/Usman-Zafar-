import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BLOGS_DATA } from '../constants';
import { ArrowUpRight, Clock, Calendar, Linkedin } from 'lucide-react';
import { LINKEDIN_POSTS } from '../content/linkedin-posts';
import NewsletterSignup from '../components/NewsletterSignup';
import FinalCTA from '../components/FinalCTA';

const BlogsListing: React.FC = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F6F5EF] min-h-screen pt-24 font-sans">
      
      {/* Header */}
      <div className="px-6 md:px-12 py-12 max-w-[1400px] mx-auto text-center mb-8">
         <span className="text-[#124442]/60 font-semibold tracking-widest text-xs uppercase mb-4 block">Journal & Perspectives</span>
         <h1 className="text-5xl lg:text-7xl font-semibold text-[#124442] tracking-tight mb-6">
            Insights
         </h1>
         <p className="text-xl text-[#124442]/70 max-w-2xl mx-auto leading-relaxed font-light">
            Analysis and commentary on the forces shaping global markets, technology policy, and leadership.
         </p>
      </div>

      {/* Grid */}
      <div className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOGS_DATA.map((article) => (
               <Link 
                  key={article.id}
                  to={`/blogs/${article.slug}`}
                  className="group flex flex-col gap-6 bg-white p-6 rounded-[32px] border border-[#124442]/5 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(18,68,66,0.1)] hover:-translate-y-1 transition-all duration-300"
               >
                  <div className="relative aspect-[16/9] w-full rounded-[20px] overflow-hidden bg-[#124442]/5 flex justify-center items-center">
                     <img
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-102"
                     />
                     <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                        <span className="text-[#124442] text-[10px] font-bold uppercase tracking-widest">{article.category}</span>
                     </div>
                  </div>

                  <div className="flex flex-col flex-grow">
                     <div className="flex items-center gap-4 text-[#124442]/40 text-xs font-medium mb-3">
                        <span className="flex items-center gap-1.5"><Calendar size={12} /> {article.date}</span>
                        <span className="flex items-center gap-1.5"><Clock size={12} /> {article.readTime}</span>
                     </div>

                     <h3 className="text-2xl font-semibold text-[#124442] leading-tight mb-3 group-hover:text-[#1A5A59] transition-colors line-clamp-2">
                        {article.title}
                     </h3>
                     
                     <p className="text-[#124442]/60 text-base leading-relaxed line-clamp-3 mb-6">
                        {article.excerpt}
                     </p>

                     <div className="mt-auto pt-6 border-t border-[#124442]/5 flex items-center justify-between text-[#124442] font-medium text-sm">
                        <span className="group-hover:text-[#1A5A59] transition-colors">Read Article</span>
                        <div className="w-8 h-8 rounded-full bg-[#124442]/5 flex items-center justify-center group-hover:bg-[#124442] group-hover:text-white transition-all">
                           <ArrowUpRight size={16} />
                        </div>
                     </div>
                  </div>
               </Link>
            ))}
         </div>
      </div>

      {/* Popular on LinkedIn */}
      <section aria-labelledby="popular-linkedin" className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
               <span className="text-[#124442]/60 font-semibold tracking-widest text-xs uppercase mb-3 block">From LinkedIn</span>
               <h2 id="popular-linkedin" className="text-3xl lg:text-4xl font-semibold text-[#124442] tracking-tight">Most-read recent posts</h2>
            </div>
            <a href="https://www.linkedin.com/in/drusmanzafar/recent-activity/all/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#124442] font-medium hover:text-[#1A5A59]">
               <Linkedin size={16} /> Follow on LinkedIn <ArrowUpRight size={16} />
            </a>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LINKEDIN_POSTS.map(p => (
               <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer"
                  className="group flex flex-col bg-white p-7 rounded-[28px] border border-[#124442]/5 shadow-sm hover:shadow-[0_20px_40px_-10px_rgba(18,68,66,0.1)] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between text-xs mb-4">
                     <span className="text-[#124442] font-bold uppercase tracking-widest">{p.topic}</span>
                     <span className="text-[#124442]/40">{p.date}</span>
                  </div>
                  <p className="text-xl font-semibold text-[#124442] leading-snug mb-3">{p.hook}</p>
                  <p className="text-[#124442]/60 leading-relaxed mb-6">{p.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[#124442] group-hover:text-[#1A5A59]">
                     <Linkedin size={14} /> Read on LinkedIn <ArrowUpRight size={14} />
                  </span>
               </a>
            ))}
         </div>
      </section>

      <div className="px-6 md:px-12 pb-24 max-w-[1400px] mx-auto">
         <NewsletterSignup variant="light" />
      </div>

      <FinalCTA />
    </div>
  );
};

export default BlogsListing;
