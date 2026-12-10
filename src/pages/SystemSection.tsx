import { useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { RotateCcw, Eye, EyeOff } from 'lucide-react';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import {
  ASSEMBLY_LAYERS,
  PRODUCT_COMPONENTS,
  type AssemblyLayerId,
  type ComponentId,
} from '../data/components';
import type { MuteMatrixConfig } from '../data/configurations';

interface SystemSectionProps {
  config: MuteMatrixConfig;
}

const INITIAL_LAYERS: Record<AssemblyLayerId, boolean> = {
  structure: true,
  plastic: true,
  magnetic: true,
  mounting: true,
  panels: true,
};

export function SystemSection({ config }: SystemSectionProps) {
  const [selectedId, setSelectedId] = useState<ComponentId>('corner-casing');
  const [visibleLayers, setVisibleLayers] =
    useState<Record<AssemblyLayerId, boolean>>(INITIAL_LAYERS);

  const selectedComponent =
    PRODUCT_COMPONENTS.find((c) => c.id === selectedId) ?? PRODUCT_COMPONENTS[1];

  const toggleLayer = (layer: AssemblyLayerId) => {
    setVisibleLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const resetAll = () => {
    setVisibleLayers(INITIAL_LAYERS);
    setSelectedId('corner-casing');
  };

  return (
    <section
      id="system"
      className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            02 / The Product System
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            One structural system. Multiple engineered interfaces.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            Explore the individual components that make the MuteMatrix modular
            mounting concept work together. Select any component or toggle
            assembly layers to inspect its mechanical role.
          </p>
        </div>

        {/* Component Selector Strip */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PRODUCT_COMPONENTS.map((comp) => {
            const active = comp.id === selectedId;
            return (
              <button
                key={comp.id}
                onClick={() => setSelectedId(comp.id)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors flex items-center gap-2 ${
                  active
                    ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                    : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                }`}
              >
                <span
                  className={`font-mono-tech text-[10px] ${
                    active ? 'text-[#A88F70]' : 'text-[#737873]'
                  }`}
                >
                  {comp.number}
                </span>
                <span>{comp.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Main 65% / 35% Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Viewer (65% -> 8 cols) */}
          <div className="lg:col-span-8 bg-[#F5F4EF] border border-[#DEDFD8] flex flex-col">
            <div className="h-[380px] sm:h-[460px] lg:h-[520px] w-full relative">
              <CanvasWrapper
                className="w-full h-full"
                camera={{ position: [2.6, 1.75, 3.2], fov: 36 }}
              >
                <MuteMatrixAssembly
                  config={config}
                  selectedComponent={selectedId}
                  onSelectComponent={setSelectedId}
                  visibleLayers={visibleLayers}
                  explodeAmount={0.18}
                />
                <ContactShadows
                  position={[0, -1.0, 0]}
                  opacity={0.22}
                  scale={5.5}
                  blur={2.2}
                />
                <OrbitControls
                  enablePan={false}
                  minDistance={1.8}
                  maxDistance={5.5}
                />
              </CanvasWrapper>

              <div className="absolute top-3.5 left-3.5 bg-[#FCFCF9]/92 border border-[#DEDFD8] px-3 py-1.5">
                <span className="font-mono-tech text-[10px] text-[#687A6B] uppercase tracking-wider">
                  {selectedComponent.number} — {selectedComponent.name}
                </span>
              </div>
            </div>

            {/* Interactive Assembly Layers Bar */}
            <div className="border-t border-[#DEDFD8] bg-[#FCFCF9] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mr-1">
                  Layers:
                </span>
                {ASSEMBLY_LAYERS.map((layer) => {
                  const visible = visibleLayers[layer.id];
                  return (
                    <button
                      key={layer.id}
                      onClick={() => toggleLayer(layer.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] border transition-colors ${
                        visible
                          ? 'bg-[#F5F4EF] border-[#687A6B] text-[#282C2A]'
                          : 'bg-transparent border-[#DEDFD8] text-[#737873] opacity-65'
                      }`}
                    >
                      {visible ? (
                        <Eye className="w-3 h-3 text-[#687A6B]" />
                      ) : (
                        <EyeOff className="w-3 h-3" />
                      )}
                      <span>{layer.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#737873] hover:text-[#282C2A]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Component Information Panel (35% -> 4 cols) */}
          <div className="lg:col-span-4 bg-[#FCFCF9] border border-[#DEDFD8] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#DEDFD8] pb-4 mb-5">
                <div>
                  <span className="font-mono-tech text-[11px] text-[#A88F70]">
                    {selectedComponent.number} / COMPONENT SPEC
                  </span>
                  <h3 className="font-heading text-xl font-medium text-[#282C2A] mt-1">
                    {selectedComponent.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-5 text-sm">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                    Purpose
                  </div>
                  <p className="text-[#282C2A] leading-relaxed text-[13.5px]">
                    {selectedComponent.purpose}
                  </p>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                    Key Design Considerations
                  </div>
                  <ul className="space-y-1.5">
                    {selectedComponent.designConsiderations.map((item, i) => (
                      <li
                        key={i}
                        className="text-[13px] text-[#282C2A] flex items-start gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#687A6B] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                    Integration Requirements
                  </div>
                  <ul className="space-y-1.5">
                    {selectedComponent.integrationRequirements.map((item, i) => (
                      <li
                        key={i}
                        className="text-[13px] text-[#737873] flex items-start gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#A88F70] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873] mb-1.5">
                    Manufacturing Considerations
                  </div>
                  <ul className="space-y-1.5">
                    {selectedComponent.manufacturingConsiderations.map((item, i) => (
                      <li
                        key={i}
                        className="text-[13px] text-[#737873] flex items-start gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#737873] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DEDFD8]">
              <p className="font-mono-tech text-[10px] text-[#737873] uppercase tracking-wider">
                Illustrative concept geometry — pending client STEP files
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
