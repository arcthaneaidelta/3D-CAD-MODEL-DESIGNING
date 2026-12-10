import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { TECHNICAL_SPECS } from '../data/engineeringContent';

type DrawingView = 'front' | 'side' | 'top' | 'section';

export function TechnicalSpecificationsSection() {
  const [view, setView] = useState<DrawingView>('front');
  const [zoom, setZoom] = useState(1);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showHatching, setShowHatching] = useState(true);

  return (
    <section
      id="technical-specs"
      className="py-20 lg:py-28 bg-[#F5F4EF] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            08 / Technical Design Specifications
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            Every interface has a purpose. Every detail has a reason.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            System-level engineering focus areas paired with an interactive
            conceptual 2D drawing of the corner casing interface.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Technical Specification Table */}
          <div className="lg:col-span-5 bg-[#FCFCF9] border border-[#DEDFD8]">
            <div className="px-5 py-3.5 border-b border-[#DEDFD8] bg-[#EBEAE4]/50">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873]">
                System Engineering Matrix
              </span>
            </div>
            <div className="divide-y divide-[#DEDFD8]">
              {TECHNICAL_SPECS.map((spec) => (
                <div key={spec.category} className="p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium text-[#282C2A]">
                      {spec.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#687A6B]">
                      {spec.focus}
                    </span>
                  </div>
                  <p className="text-xs text-[#737873] leading-relaxed">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive SVG Technical Drawing */}
          <div className="lg:col-span-7 bg-[#FCFCF9] border border-[#DEDFD8]">
            <div className="border-b border-[#DEDFD8] px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-[#EBEAE4]/50">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['front', 'Front view'],
                    ['side', 'Side view'],
                    ['top', 'Top view'],
                    ['section', 'Section view'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setView(id)}
                    className={`px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                      view === id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowDimensions(!showDimensions)}
                  className={`px-2.5 py-1 text-[11px] border ${
                    showDimensions
                      ? 'border-[#687A6B] text-[#687A6B]'
                      : 'border-[#DEDFD8] text-[#737873]'
                  }`}
                >
                  Dims
                </button>
                <button
                  onClick={() => setShowHatching(!showHatching)}
                  className={`px-2.5 py-1 text-[11px] border ${
                    showHatching
                      ? 'border-[#687A6B] text-[#687A6B]'
                      : 'border-[#DEDFD8] text-[#737873]'
                  }`}
                >
                  Hatch
                </button>
                <button
                  onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))}
                  className="p-1 border border-[#DEDFD8] text-[#282C2A]"
                  aria-label="Zoom in drawing"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(0.8, z - 0.15))}
                  className="p-1 border border-[#DEDFD8] text-[#282C2A]"
                  aria-label="Zoom out drawing"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoom(1)}
                  className="p-1 border border-[#DEDFD8] text-[#737873]"
                  aria-label="Reset drawing zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* SVG Viewport */}
            <div className="h-[380px] sm:h-[440px] w-full overflow-hidden flex items-center justify-center bg-[#F5F4EF] relative p-6">
              <svg
                viewBox="0 0 420 280"
                className="w-full h-full max-w-[520px] transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              >
                <defs>
                  <pattern
                    id="sectionHatch"
                    width="8"
                    height="8"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="#737873"
                      strokeWidth="0.8"
                    />
                  </pattern>
                </defs>

                {/* Centerlines */}
                <line
                  x1="40"
                  y1="140"
                  x2="380"
                  y2="140"
                  stroke="#A88F70"
                  strokeWidth="0.6"
                  strokeDasharray="6 4"
                />
                <line
                  x1="210"
                  y1="30"
                  x2="210"
                  y2="250"
                  stroke="#A88F70"
                  strokeWidth="0.6"
                  strokeDasharray="6 4"
                />

                {view === 'front' && (
                  <g>
                    <rect
                      x="110"
                      y="70"
                      width="200"
                      height="140"
                      fill="#FCFCF9"
                      stroke="#282C2A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="135"
                      y="95"
                      width="150"
                      height="90"
                      fill="#EBEAE4"
                      stroke="#687A6B"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="175"
                      cy="140"
                      r="14"
                      fill="none"
                      stroke="#282C2A"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="245"
                      cy="140"
                      r="14"
                      fill="none"
                      stroke="#282C2A"
                      strokeWidth="1.2"
                    />
                  </g>
                )}

                {view === 'side' && (
                  <g>
                    <rect
                      x="140"
                      y="65"
                      width="140"
                      height="150"
                      fill="#FCFCF9"
                      stroke="#282C2A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="140"
                      y="90"
                      width="55"
                      height="100"
                      fill="#EBEAE4"
                      stroke="#737873"
                      strokeWidth="1"
                    />
                    <rect
                      x="255"
                      y="95"
                      width="25"
                      height="90"
                      fill="#D2D1CA"
                      stroke="#687A6B"
                      strokeWidth="1.2"
                    />
                  </g>
                )}

                {view === 'top' && (
                  <g>
                    <rect
                      x="100"
                      y="85"
                      width="220"
                      height="110"
                      fill="#FCFCF9"
                      stroke="#282C2A"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="100"
                      y1="115"
                      x2="320"
                      y2="115"
                      stroke="#737873"
                      strokeWidth="1"
                    />
                    <rect
                      x="165"
                      y="125"
                      width="90"
                      height="55"
                      fill="#EBEAE4"
                      stroke="#687A6B"
                      strokeWidth="1.2"
                    />
                  </g>
                )}

                {view === 'section' && (
                  <g>
                    <path
                      d="M110 70 H310 V210 H110 V175 H170 V105 H110 Z"
                      fill={showHatching ? 'url(#sectionHatch)' : '#EBEAE4'}
                      stroke="#282C2A"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="185"
                      y="108"
                      width="95"
                      height="64"
                      fill="#FCFCF9"
                      stroke="#687A6B"
                      strokeWidth="1.2"
                    />
                  </g>
                )}

                {/* Illustrative Dimension Annotations */}
                {showDimensions && (
                  <g className="font-mono-tech" fontSize="9" fill="#282C2A">
                    <line
                      x1="110"
                      y1="48"
                      x2="310"
                      y2="48"
                      stroke="#282C2A"
                      strokeWidth="0.8"
                    />
                    <text x="210" y="42" textAnchor="middle">
                      W: CONCEPTUAL ENVELOPE
                    </text>
                    <line
                      x1="82"
                      y1="70"
                      x2="82"
                      y2="210"
                      stroke="#282C2A"
                      strokeWidth="0.8"
                    />
                    <text
                      x="74"
                      y="140"
                      textAnchor="middle"
                      transform="rotate(-90 74 140)"
                    >
                      H: CONCEPTUAL
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="border-t border-[#DEDFD8] bg-[#FCFCF9] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] text-[#A88F70] uppercase tracking-wider">
                ILLUSTRATIVE CONCEPT DIMENSIONS — NOT PRODUCTION MEASUREMENTS
              </span>
              <span className="font-mono-tech text-[10px] text-[#737873] uppercase">
                View: {view}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
