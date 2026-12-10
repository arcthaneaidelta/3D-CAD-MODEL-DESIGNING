import { useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import {
  CASING_OPTIONS,
  RETENTION_OPTIONS,
  type MuteMatrixConfig,
} from '../data/configurations';

interface CasingDesignSectionProps {
  config: MuteMatrixConfig;
  onChangeConfig: (patch: Partial<MuteMatrixConfig>) => void;
}

const HOTSPOTS = [
  {
    id: 'frame-contact',
    name: 'Frame contact surface',
    purpose: 'Wraps around the existing aluminum extrusion datum faces.',
    engineering: 'Controlled slip-fit clearance for repeatable corner registration.',
    manufacturing: 'Flat internal datum faces printed perpendicular to Z-axis.',
  },
  {
    id: 'attachment',
    name: 'Mechanical attachment interface',
    purpose: 'Secures the plastic casing to the aluminum frame channel.',
    engineering: 'Positive mechanical stop prevents axial creep.',
    manufacturing: 'Chamfered fastener bosses avoid unsupported overhangs.',
  },
  {
    id: 'magnet-pocket',
    name: 'Magnet pocket',
    purpose: 'Houses the replaceable magnetic cartridge.',
    engineering: 'Guided insertion rails maintain alignment with panel interface.',
    manufacturing: 'Tuned pocket tolerance for clean cartridge sliding.',
  },
  {
    id: 'retention',
    name: 'Retention feature',
    purpose: 'Locks the magnetic cartridge inside the casing.',
    engineering: 'Prevents magnet movement during panel removal.',
    manufacturing: 'Layer orientation aligned along retention clip bending axis.',
  },
  {
    id: 'receiver',
    name: 'Panel receiver interface',
    purpose: 'Supports and guides the removable panel.',
    engineering: 'Lead-in chamfer simplifies blind panel alignment.',
    manufacturing: 'Reinforced shoulder transition to main casing wall.',
  },
  {
    id: 'walls',
    name: 'Structural wall sections',
    purpose: 'Transfers panel and handling loads into the aluminum frame.',
    engineering: 'Uniform wall thickness minimizes warping and stress.',
    manufacturing: 'Designed for 3–4 perimeter loops in FDM printing.',
  },
];

export function CasingDesignSection({
  config,
  onChangeConfig,
}: CasingDesignSectionProps) {
  const [viewMode, setViewMode] = useState<'exterior' | 'cutaway' | 'exploded'>(
    'exterior'
  );
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);

  return (
    <section
      id="casing-design"
      className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            04 / Custom Plastic Casing Design
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            The interface between structure and precision.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            Casing design involves more than an external shell. Each corner
            housing is engineered around the aluminum extrusion for fitment,
            cartridge serviceability, and reliable FDM printability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3D Corner Casing Visualization */}
          <div className="lg:col-span-7 bg-[#F5F4EF] border border-[#DEDFD8]">
            <div className="border-b border-[#DEDFD8] px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-[#FCFCF9]">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873]">
                Corner Casing Inspection
              </span>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ['exterior', 'Exterior view'],
                    ['cutaway', 'Cutaway view'],
                    ['exploded', 'Exploded view'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setViewMode(id)}
                    className={`px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                      viewMode === id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-transparent text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[380px] sm:h-[460px] w-full relative">
              <CanvasWrapper
                className="w-full h-full"
                camera={{ position: [2.1, 1.4, 2.3], fov: 34 }}
              >
                <MuteMatrixAssembly
                  config={config}
                  selectedComponent="corner-casing"
                  sectionalCutaway={viewMode === 'cutaway'}
                  explodeAmount={viewMode === 'exploded' ? 0.55 : 0.08}
                />
                <ContactShadows
                  position={[0, -1.0, 0]}
                  opacity={0.22}
                  scale={5}
                  blur={2}
                />
                <OrbitControls
                  target={[0.6, 0.4, 0]}
                  enablePan={false}
                  minDistance={1.5}
                  maxDistance={4.8}
                />
              </CanvasWrapper>

              {/* Floating Hotspot Detail */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:max-w-sm bg-[#FCFCF9]/95 border border-[#DEDFD8] p-3.5">
                <div className="font-mono-tech text-[10px] text-[#687A6B] uppercase tracking-wider mb-1">
                  {activeHotspot.name}
                </div>
                <p className="text-xs text-[#282C2A] mb-1.5">
                  {activeHotspot.purpose}
                </p>
                <div className="text-[11px] text-[#737873]">
                  <span className="text-[#A88F70] font-medium">Engineering:</span>{' '}
                  {activeHotspot.engineering}
                </div>
                <div className="text-[11px] text-[#737873] mt-0.5">
                  <span className="text-[#687A6B] font-medium">FDM:</span>{' '}
                  {activeHotspot.manufacturing}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hotspots & Design Configuration */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-3">
                Selectable Casing Features
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {HOTSPOTS.map((spot) => {
                  const active = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => setActiveHotspot(spot)}
                      className={`text-left p-3 border text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#F5F4EF] border-[#687A6B] text-[#282C2A]'
                          : 'bg-transparent border-[#DEDFD8] text-[#737873] hover:text-[#282C2A]'
                      }`}
                    >
                      {spot.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Demonstration Configuration Panel */}
            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#DEDFD8] pb-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873]">
                  Casing Concept Configuration
                </span>
                <span className="font-mono-tech text-[10px] text-[#A88F70]">
                  ILLUSTRATIVE ONLY
                </span>
              </div>

              <div>
                <div className="text-xs font-medium text-[#282C2A] mb-2">
                  Casing profile
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CASING_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => onChangeConfig({ casingProfile: opt.id })}
                      className={`p-2.5 text-left border text-xs transition-colors ${
                        config.casingProfile === opt.id
                          ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                          : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#282C2A] mb-2">
                  Magnet pocket
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ['single', 'Single pocket'],
                      ['dual', 'Dual pocket'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => onChangeConfig({ magnetConfig: id })}
                      className={`p-2.5 text-left border text-xs transition-colors ${
                        config.magnetConfig === id
                          ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                          : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#282C2A] mb-2">
                  Retention method
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {RETENTION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() =>
                        onChangeConfig({ retentionConcept: opt.id })
                      }
                      className={`p-2.5 text-left border text-xs transition-colors ${
                        config.retentionConcept === opt.id
                          ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                          : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
