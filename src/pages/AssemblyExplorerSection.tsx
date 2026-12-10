import { useRef, useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import {
  Layers,
  Box,
  Scissors,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import { PRODUCT_COMPONENTS, type ComponentId } from '../data/components';
import type { MuteMatrixConfig } from '../data/configurations';

interface AssemblyExplorerSectionProps {
  config: MuteMatrixConfig;
}

const TIMELINE_STEPS = [
  {
    step: 0,
    label: '01 — Structure',
    explode: 0.0,
    focus: 'aluminum-frame' as ComponentId,
    caption: 'Existing aluminum extrusion foundation establishes perimeter datums.',
  },
  {
    step: 1,
    label: '02 — Casing',
    explode: 0.25,
    focus: 'corner-casing' as ComponentId,
    caption: 'Custom plastic corner casings wrap and register against the frame.',
  },
  {
    step: 2,
    label: '03 — Magnetic interface',
    explode: 0.55,
    focus: 'magnetic-cartridge' as ComponentId,
    caption: 'Replaceable magnetic cartridges and retention caps seat into the casing.',
  },
  {
    step: 3,
    label: '04 — Panel receiver',
    explode: 0.8,
    focus: 'panel-receiver' as ComponentId,
    caption: 'Frame-side receivers align with panel-side mounting interfaces.',
  },
  {
    step: 4,
    label: '05 — Panel installation',
    explode: 1.0,
    focus: 'removable-panel' as ComponentId,
    caption: 'Full exploded relationship from structural frame to removable panel.',
  },
];

export function AssemblyExplorerSection({ config }: AssemblyExplorerSectionProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [timelineIdx, setTimelineIdx] = useState(4);
  const [explodeAmount, setExplodeAmount] = useState(0.75);
  const [sectionalCutaway, setSectionalCutaway] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<ComponentId | null>(null);

  const currentStep = TIMELINE_STEPS[timelineIdx];
  const selectedInfo = selectedComponent
    ? PRODUCT_COMPONENTS.find((c) => c.id === selectedComponent)
    : null;

  const handleSelectStep = (idx: number) => {
    setTimelineIdx(idx);
    setExplodeAmount(TIMELINE_STEPS[idx].explode);
    setSelectedComponent(TIMELINE_STEPS[idx].focus);
  };

  const handleReset = () => {
    setExplodeAmount(0);
    setTimelineIdx(0);
    setSelectedComponent(null);
    setSectionalCutaway(false);
    controlsRef.current?.reset();
  };

  return (
    <section
      id="assembly-explorer"
      className="py-20 lg:py-28 bg-[#F5F4EF] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
              03 / Interactive 3D Assembly Explorer
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-3">
              See how every component comes together.
            </h2>
            <p className="text-[15px] text-[#737873] leading-relaxed">
              Explore the assembly, inspect individual interfaces, and understand
              the relationship between the aluminum frame, plastic casing,
              magnetic mounting system, and removable panels.
            </p>
          </div>

          {/* Mode Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setExplodeAmount(explodeAmount > 0.1 ? 0 : 0.85)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors ${
                explodeAmount > 0.1
                  ? 'bg-[#687A6B] text-[#FCFCF9] border-[#687A6B]'
                  : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{explodeAmount > 0.1 ? 'Exploded view' : 'Assembly view'}</span>
            </button>

            <button
              onClick={() => setSectionalCutaway(!sectionalCutaway)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors ${
                sectionalCutaway
                  ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                  : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Sectional cutaway</span>
            </button>

            <button
              onClick={() => setSelectedComponent(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FCFCF9] text-[#282C2A] border border-[#DEDFD8] hover:border-[#687A6B] transition-colors"
            >
              <Box className="w-3.5 h-3.5" />
              <span>Show all</span>
            </button>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FCFCF9] text-[#737873] border border-[#DEDFD8] hover:text-[#282C2A] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Large 3D Viewport */}
        <div className="relative bg-[#EBEAE4] border border-[#DEDFD8] h-[440px] sm:h-[540px] lg:h-[600px] w-full">
          <CanvasWrapper
            className="w-full h-full"
            camera={{ position: [2.8, 1.9, 3.8], fov: 36 }}
          >
            <MuteMatrixAssembly
              config={config}
              explodeAmount={explodeAmount}
              selectedComponent={selectedComponent}
              onSelectComponent={(id) =>
                setSelectedComponent((prev) => (prev === id ? null : id))
              }
              sectionalCutaway={sectionalCutaway}
            />
            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.22}
              scale={6.5}
              blur={2.4}
            />
            <OrbitControls
              ref={controlsRef}
              enablePan={true}
              minDistance={1.6}
              maxDistance={6.5}
            />
          </CanvasWrapper>

          {/* Technical Annotation Overlay */}
          <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-[#FCFCF9]/95 border border-[#DEDFD8] p-4">
            <div className="font-mono-tech text-[10px] text-[#A88F70] uppercase tracking-wider mb-1">
              {selectedInfo
                ? `${selectedInfo.number} / ${selectedInfo.shortName}`
                : currentStep.label}
            </div>
            <p className="text-xs text-[#282C2A] leading-relaxed">
              {selectedInfo
                ? selectedInfo.technicalAnnotation
                : currentStep.caption}
            </p>
          </div>

          {/* Explode Slider */}
          <div className="absolute bottom-4 right-4 bg-[#FCFCF9]/95 border border-[#DEDFD8] px-4 py-2.5 flex items-center gap-3">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873]">
              Separation
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={explodeAmount}
              onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-[#687A6B]"
              aria-label="Exploded view separation"
            />
            <span className="font-mono-tech text-[10px] text-[#282C2A] w-8 text-right">
              {Math.round(explodeAmount * 100)}%
            </span>
          </div>
        </div>

        {/* Horizontal Exploded View Timeline */}
        <div className="mt-6 bg-[#FCFCF9] border border-[#DEDFD8] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873]">
              Assembly Sequence Timeline
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelectStep(Math.max(0, timelineIdx - 1))}
                disabled={timelineIdx === 0}
                className="p-1.5 border border-[#DEDFD8] text-[#282C2A] disabled:opacity-35 hover:border-[#687A6B]"
                aria-label="Previous assembly stage"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  handleSelectStep(
                    Math.min(TIMELINE_STEPS.length - 1, timelineIdx + 1)
                  )
                }
                disabled={timelineIdx === TIMELINE_STEPS.length - 1}
                className="p-1.5 border border-[#DEDFD8] text-[#282C2A] disabled:opacity-35 hover:border-[#687A6B]"
                aria-label="Next assembly stage"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {TIMELINE_STEPS.map((s, idx) => {
              const active = idx === timelineIdx;
              return (
                <button
                  key={s.step}
                  onClick={() => handleSelectStep(idx)}
                  className={`text-left p-3 border transition-colors ${
                    active
                      ? 'bg-[#F5F4EF] border-[#687A6B]'
                      : 'bg-transparent border-[#DEDFD8] hover:border-[#A88F70]'
                  }`}
                >
                  <div
                    className={`font-mono-tech text-[10px] mb-1 ${
                      active ? 'text-[#687A6B]' : 'text-[#737873]'
                    }`}
                  >
                    {s.label}
                  </div>
                  <div className="h-[2px] w-full bg-[#DEDFD8]">
                    <div
                      className={`h-full transition-all ${
                        idx <= timelineIdx ? 'bg-[#687A6B] w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
