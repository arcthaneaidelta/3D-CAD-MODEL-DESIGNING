import { useState } from 'react';
import { DEVELOPMENT_STAGES } from '../data/engineeringContent';

export function DevelopmentProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DEVELOPMENT_STAGES[activeIdx];

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            09 / Product Development Process
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            From existing frame geometry to a production-ready prototype.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            A structured seven-stage engineering workflow taking the supplied
            aluminum extrusion from initial STEP analysis to final CAD handover.
          </p>
        </div>

        {/* Connected Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2 mb-8">
          {DEVELOPMENT_STAGES.map((stage, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={stage.number}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 border transition-colors flex flex-col justify-between ${
                  active
                    ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                    : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                }`}
              >
                <span
                  className={`font-mono-tech text-[10px] mb-2 ${
                    active ? 'text-[#A88F70]' : 'text-[#737873]'
                  }`}
                >
                  {stage.number}
                </span>
                <span className="text-xs font-medium leading-snug">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Details */}
        <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEDFD8] pb-4 mb-6">
            <div>
              <span className="font-mono-tech text-[11px] text-[#A88F70]">
                STAGE {current.number}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-medium text-[#282C2A] mt-0.5">
                {current.title}
              </h3>
            </div>
            <span className="font-mono-tech text-[10px] text-[#687A6B] uppercase tracking-wider">
              {activeIdx + 1} of {DEVELOPMENT_STAGES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                Objective
              </div>
              <p className="text-xs text-[#282C2A] leading-relaxed">
                {current.objective}
              </p>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                Work Involved
              </div>
              <p className="text-xs text-[#282C2A] leading-relaxed">
                {current.workInvolved}
              </p>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                Expected Output
              </div>
              <p className="text-xs text-[#687A6B] font-medium leading-relaxed">
                {current.expectedOutput}
              </p>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                Engineering Considerations
              </div>
              <p className="text-xs text-[#737873] leading-relaxed">
                {current.considerations}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
