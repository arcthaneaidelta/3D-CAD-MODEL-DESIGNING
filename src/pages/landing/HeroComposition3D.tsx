import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function HeroComposition3D() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hoveredTarget, setHoveredTarget] = useState<'orig' | 'rrts' | 'center' | null>(null);
  const [allowMouseTilt, setAllowMouseTilt] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAllowMouseTilt(!isTouch && !reduced);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMouseTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const lineHighlight = hoveredTarget === 'center';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto w-full max-w-xl select-none py-6"
      style={{ perspective: '1200px' }}
    >
      <div
        className="relative min-h-[420px] sm:min-h-[460px] transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: allowMouseTilt ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : undefined,
        }}
      >
        {/* Connecting SVG Evidence Lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 520 440"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 135 120 C 195 150, 215 185, 255 215"
            stroke={lineHighlight ? '#202C35' : '#C5B9A5'}
            strokeWidth={lineHighlight ? 2 : 1.25}
            strokeDasharray={lineHighlight ? undefined : '4 4'}
            className="transition-colors duration-200"
          />
          <path
            d="M 385 115 C 330 145, 305 185, 265 215"
            stroke={lineHighlight ? '#202C35' : '#829589'}
            strokeWidth={lineHighlight ? 2 : 1.25}
            strokeDasharray={lineHighlight ? undefined : '4 4'}
            className="transition-colors duration-200"
          />
          <path
            d="M 160 355 C 210 320, 230 285, 260 250"
            stroke={lineHighlight ? '#A96F58' : '#C5B9A5'}
            strokeWidth={lineHighlight ? 1.75 : 1}
          />
          <circle cx="260" cy="220" r={lineHighlight ? 5 : 3.5} fill="#202C35" />
        </svg>

        {/* 1. Floating Original Curriculum Document (Left Back) */}
        <div
          onMouseEnter={() => setHoveredTarget('orig')}
          onMouseLeave={() => setHoveredTarget(null)}
          className="animate-float-gentle absolute left-1 top-4 w-[58%] sm:w-[54%] border border-[#C5B9A5] bg-white p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1"
          style={{ transform: 'translateZ(20px) rotate(-2deg)' }}
        >
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-2">
            <span className="font-mono-data text-[10px] uppercase tracking-wider text-[#737A78]">
              PY24-25 · Baseline
            </span>
            <span
              className={`font-mono-data text-[10px] px-1.5 py-0.5 border transition-opacity ${
                hoveredTarget === 'orig'
                  ? 'border-[#202C35] bg-[#202C35] text-white opacity-100'
                  : 'border-[#E5E3DC] bg-[#F6F5F0] text-[#737A78] opacity-85'
              }`}
            >
              Original curriculum
            </span>
          </div>
          <p className="mt-2.5 font-serif-editorial text-sm font-medium text-[#202C35]">
            Ready to Shine — Sample Unit A
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#737A78]">
            [Illustrative] Children match numeral cards beside counting bears; teacher confirms accuracy.
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-[#E5E3DC] pt-2 font-mono-data text-[10px] text-[#737A78]">
            <span>Lesson 03 · p. 12</span>
            <span>Evid. #05</span>
          </div>
        </div>

        {/* 2. Floating Redesigned Curriculum Document (Right Back) */}
        <div
          onMouseEnter={() => setHoveredTarget('rrts')}
          onMouseLeave={() => setHoveredTarget(null)}
          className="animate-float-gentle absolute right-1 top-8 w-[58%] sm:w-[54%] border border-[#829589] bg-white p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1"
          style={{ transform: 'translateZ(30px) rotate(1.8deg)', animationDelay: '1.2s' }}
        >
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-2">
            <span className="font-mono-data text-[10px] uppercase tracking-wider text-[#829589]">
              PY25-26 · Redesigned
            </span>
            <span
              className={`font-mono-data text-[10px] px-1.5 py-0.5 border transition-opacity ${
                hoveredTarget === 'rrts'
                  ? 'border-[#202C35] bg-[#202C35] text-white opacity-100'
                  : 'border-[#B9D2C4] bg-[#EBF3EE] text-[#26543F] opacity-90'
              }`}
            >
              Reimagined curriculum
            </span>
          </div>
          <p className="mt-2.5 font-serif-editorial text-sm font-medium text-[#202C35]">
            Reimagined Unit 03 — Building Sets
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#737A78]">
            [Illustrative] Educator asks &ldquo;How do you know?&rdquo; and models two verification strategies.
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-[#E5E3DC] pt-2 font-mono-data text-[10px] text-[#737A78]">
            <span>Lesson 02 · p. 18</span>
            <span>Evid. #06</span>
          </div>
        </div>

        {/* 3. Central Interactive Comparison Layer */}
        <button
          type="button"
          onClick={() => navigate('/app/matrix')}
          onMouseEnter={() => setHoveredTarget('center')}
          onMouseLeave={() => setHoveredTarget(null)}
          className={`group absolute left-1/2 top-[48%] w-[84%] sm:w-[76%] -translate-x-1/2 -translate-y-1/4 border bg-white p-5 text-left transition-all duration-200 ${
            hoveredTarget === 'center'
              ? 'border-[#202C35] shadow-md -translate-y-[27%]'
              : 'border-[#202C35]/35 shadow-sm'
          }`}
          style={{ transform: 'translateZ(56px)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-data text-[10px] uppercase tracking-wider text-[#737A78]">
              Central Comparison Matrix · Click to inspect
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#202C35] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-[#737A78]">Mathematics · Cognitive Demand</p>
              <h3 className="font-serif-editorial text-lg text-[#202C35]">
                Mathematical Reasoning & Justification
              </h3>
            </div>
            {/* 7. Miniature Rigor Indicator */}
            <div className="inline-flex items-center gap-1.5 border border-[#B9D2C4] bg-[#EBF3EE] px-2.5 py-1 text-xs font-medium text-[#26543F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2F684E]" />
              <span className="font-mono-data">MR</span>
              <span>More rigorous</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-5 gap-1.5 border-t border-[#E5E3DC] pt-3 font-mono-data text-[10px]">
            <div className="bg-[#EBF3EE] px-1.5 py-1 text-center text-[#26543F]">COV: MR</div>
            <div className="bg-[#EBF3EE] px-1.5 py-1 text-center text-[#26543F]">COG: MR</div>
            <div className="bg-[#EBF3EE] px-1.5 py-1 text-center text-[#26543F]">EXP: MR</div>
            <div className="bg-[#EBF3EE] px-1.5 py-1 text-center text-[#26543F]">DEV: MR</div>
            <div className="bg-[#EBF3EE] px-1.5 py-1 text-center text-[#26543F]">STD: MR</div>
          </div>
        </button>

        {/* 4 & 5. Floating Evidence Citation Strip & Small Construct Labels */}
        <div
          className="absolute bottom-2 left-3 border border-[#E5E3DC] bg-[#EFEEE8] px-3 py-2 text-[11px] text-[#202C35]"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span className="font-mono-data text-[10px] text-[#737A78]">CITATIONS TRACEABLE · </span>
          <span className="font-medium">Blind Human Validation: Verified</span>
        </div>

        <div
          className="hidden sm:block absolute bottom-4 right-4 border border-[#E5E3DC] bg-white px-2.5 py-1.5 font-mono-data text-[10px] text-[#737A78]"
          style={{ transform: 'translateZ(35px)' }}
        >
          Construct #06 · Illustrative Sample
        </div>
      </div>
    </div>
  );
}
