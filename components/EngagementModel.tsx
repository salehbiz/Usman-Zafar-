import React from 'react';
import { UserCheck, Building2 } from 'lucide-react';

/** Explains who delivers what: personal board advisory vs. World Business Hub programmes. */
const EngagementModel: React.FC<{ className?: string }> = ({ className = '' }) => (
  <section aria-labelledby="engagement-model" className={`rounded-[28px] bg-white/70 border border-[#124442]/10 p-8 md:p-10 ${className}`}>
    <h2 id="engagement-model" className="text-xs font-bold uppercase tracking-[0.2em] text-[#124442]/60 mb-6">How engagements work</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex gap-4">
        <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#124442] text-[#C8F16B] flex items-center justify-center"><UserCheck size={22} /></div>
        <div>
          <h3 className="text-lg font-bold text-[#124442]">Board advisory &amp; C-Level Market Acceleration</h3>
          <p className="mt-2 text-[#124442]/75 leading-relaxed">
            Led personally by Dr. Usman Zafar. The strategy, board work and introductions to decision-makers come from him directly. You are never handed off to a team.
          </p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#124442]/10 text-[#124442] flex items-center justify-center"><Building2 size={22} /></div>
        <div>
          <h3 className="text-lg font-bold text-[#124442]">Economic development programmes</h3>
          <p className="mt-2 text-[#124442]/75 leading-relaxed">
            Delivered through World Business Hub (WBH), the firm he leads as CEO, in smart cities, healthcare, infrastructure, green energy and youth development.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default EngagementModel;
