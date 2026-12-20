import React from 'react';
import { UserCheck, Building2 } from 'lucide-react';

/** Explains who delivers what: personal board advisory vs. World Business Hub programmes. */
const EngagementModel: React.FC<{ className?: string }> = ({ className = '' }) => (
  <section aria-labelledby="engagement-model" className={`rounded-[28px] bg-white/70 border border-[#124442]/10 p-8 md:p-10 ${className}`}>
    <h2 id="engagement-model" className="text-xs font-bold uppercase tracking-[0.2em] text-[#124442]/60 mb-6">Who you work with</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex gap-4">
        <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#124442] text-[#C8F16B] flex items-center justify-center"><UserCheck size={22} /></div>
        <div>
          <h3 className="text-xl font-bold text-[#124442]">Board advisory: you get Dr. Zafar. Directly.</h3>
          <p className="mt-2 text-[#124442]/75 leading-relaxed">
            He leads the strategy, sits with your board and opens the doors himself. No hand-offs. No junior team.
          </p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#124442]/10 text-[#124442] flex items-center justify-center"><Building2 size={22} /></div>
        <div>
          <h3 className="text-xl font-bold text-[#124442]">Economic development: delivered by WBH.</h3>
          <p className="mt-2 text-[#124442]/75 leading-relaxed">
            Smart cities, healthcare, infrastructure, green energy and youth development programmes, run by World Business Hub, the firm he leads as CEO.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default EngagementModel;
