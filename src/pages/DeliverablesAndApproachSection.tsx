import { useState } from 'react';
import { Folder, FileText, ChevronDown, ChevronRight } from 'lucide-react';
import { DELIVERABLE_PACKAGES } from '../data/engineeringContent';

export function DeliverablesAndApproachSection() {
  const [expandedId, setExpandedId] = useState<string>('cad');

  return (
    <>
      {/* Page Ten: Deliverables & Project Handover */}
      <section
        id="deliverables"
        className="py-20 lg:py-28 bg-[#F5F4EF] border-t border-[#DEDFD8]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
                10 / Deliverables & Project Handover
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-3">
                A complete engineering handover. Not just a 3D model.
              </h2>
              <p className="text-[15px] text-[#737873] leading-relaxed">
                Structured CAD, print-ready meshes, editable source files, and
                technical documentation organized for manufacturing.
              </p>
            </div>
            <span className="font-mono-tech text-[10px] text-[#A88F70] uppercase tracking-wider border border-[#DEDFD8] bg-[#FCFCF9] px-3 py-1.5 self-start">
              Sample / Concept File Structure
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERABLE_PACKAGES.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className="bg-[#FCFCF9] border border-[#DEDFD8] flex flex-col justify-between"
                >
                  <button
                    onClick={() =>
                      setExpandedId(isExpanded ? '' : pkg.id)
                    }
                    className="w-full text-left p-5 flex items-start justify-between gap-3 hover:bg-[#F5F4EF]/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Folder className="w-4 h-4 text-[#687A6B]" />
                        <span className="font-mono-tech text-[10px] text-[#A88F70] uppercase">
                          {pkg.format}
                        </span>
                      </div>
                      <h3 className="font-heading text-base font-medium text-[#282C2A]">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-[#737873] mt-1 leading-relaxed">
                        {pkg.description}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#737873] shrink-0 mt-1" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#737873] shrink-0 mt-1" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[#DEDFD8] bg-[#F5F4EF] px-5 py-3.5 space-y-2">
                      {pkg.sampleFiles.map((file) => (
                        <div
                          key={file}
                          className="flex items-center gap-2 font-mono-tech text-[11px] text-[#282C2A]"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#737873] shrink-0" />
                          <span className="truncate">{file}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Page Eleven: About the Approach */}
      <section
        id="approach"
        className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6">
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
                11 / Engineering Approach
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-5">
                Mechanical design that considers the entire product.
              </h2>
              <p className="text-[15px] text-[#737873] leading-relaxed">
                The strongest product designs are developed by understanding how
                every component interacts with the complete assembly. From
                structural integration and mechanical clearances to magnetic
                retention, panel alignment, and additive manufacturing, every
                decision supports a functional, serviceable, and manufacturable
                product.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  title: 'Integration first',
                  desc: 'Develop new components around the supplied structural geometry.',
                },
                {
                  title: 'Function before decoration',
                  desc: 'Prioritize fitment, retention, alignment, and serviceability.',
                },
                {
                  title: 'Manufacturing in mind',
                  desc: 'Consider printing constraints from the beginning instead of as an afterthought.',
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="bg-[#FCFCF9] border border-[#DEDFD8] p-5"
                >
                  <h3 className="font-heading text-sm font-semibold text-[#282C2A] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#737873] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
