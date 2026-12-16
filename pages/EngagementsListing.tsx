import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ENGAGEMENTS } from '../seo/engagements';

const EngagementsListing: React.FC = () => (
  <div className="min-h-screen bg-[#F6F5EF] font-sans text-[#124442] pt-20">
    <section className="px-6 md:px-12 pt-12 pb-24 max-w-[1400px] mx-auto">
      <nav aria-label="Breadcrumb" className="text-sm text-[#124442]/50 mb-8">
        <Link to="/" className="hover:text-[#124442]">Home</Link><span className="mx-2">/</span>
        <Link to="/board-advisory" className="hover:text-[#124442]">Board Advisory</Link><span className="mx-2">/</span>
        <span className="text-[#124442]/80">Board Engagements</span>
      </nav>
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08] max-w-4xl mb-6">Board Engagements and Case Studies</h1>
      <p className="text-lg md:text-xl text-[#124442]/75 max-w-3xl mb-14">Selected board, advisory and executive mandates held by Dr. Usman Zafar across the GCC, Europe, Africa and Asia: what each organisation needed, the role he took and the milestones delivered.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ENGAGEMENTS.map(e => (
          <Link key={e.slug} to={`/board-engagements/${e.slug}`} className="group bg-white/70 border border-[#124442]/5 rounded-[28px] p-8 hover:border-[#124442]/30 transition-colors flex flex-col">
            <p className="text-xs uppercase tracking-widest text-[#124442]/50 mb-3">{e.sector} · {e.location}</p>
            <h2 className="text-2xl font-semibold mb-2">{e.org}</h2>
            <p className="text-[#124442]/70 mb-4">{e.role}</p>
            <p className="text-sm text-[#124442]/60 leading-relaxed flex-grow">{e.summary}</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold mt-6">Read case study <ArrowUpRight size={14} /></span>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

export default EngagementsListing;
