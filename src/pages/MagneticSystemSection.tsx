import { useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { ArrowUpRight, ArrowDownLeft, Magnet } from 'lucide-react';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import { MAGNET_OPTIONS, type MuteMatrixConfig } from '../data/configurations';

interface MagneticSystemSectionProps {
  config: MuteMatrixConfig;
  onChangeConfig: (patch: Partial<MuteMatrixConfig>) => void;
}

export function MagneticSystemSection({
  config,
  onChangeConfig,
}: MagneticSystemSectionProps) {
  const [cartridgeOut, setCartridgeOut] = useState(true);
  const [panelRemoved, setPanelRemoved] = useState(true);

  const selectedMagnet =
    MAGNET_OPTIONS.find((m) => m.id === config.magnetConfig) ??
    MAGNET_OPTIONS[1];

  return (
    <section
      id="magnetic-system"
      className="py-20 lg:py-28 bg-[#F5F4EF] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            05 / Interchangeable Magnetic Mounting System
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            Magnetic mounting. Designed for flexibility.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            A modular magnetic interface concept designed around replaceable
            magnet inserts, controlled positioning, and adaptable holding
            configurations. Magnets are serviceable rather than permanently
            sealed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive 3D Close-Up */}
          <div className="lg:col-span-7 bg-[#EBEAE4] border border-[#DEDFD8]">
            <div className="h-[400px] sm:h-[480px] w-full relative">
              <CanvasWrapper
                className="w-full h-full"
                camera={{ position: [2.0, 1.35, 2.25], fov: 33 }}
              >
                <MuteMatrixAssembly
                  config={config}
                  selectedComponent="magnetic-cartridge"
                  cartridgeOut={cartridgeOut}
                  panelRemoved={panelRemoved}
                  explodeAmount={0.12}
                />
                <ContactShadows
                  position={[0, -1.0, 0]}
                  opacity={0.22}
                  scale={5}
                  blur={2}
                />
                <OrbitControls
                  target={[0.65, 0.42, 0.1]}
                  enablePan={false}
                  minDistance={1.4}
                  maxDistance={4.5}
                />
              </CanvasWrapper>

              <div className="absolute top-3.5 left-3.5 bg-[#FCFCF9]/95 border border-[#DEDFD8] px-3 py-1.5 flex items-center gap-2">
                <Magnet className="w-3.5 h-3.5 text-[#A88F70]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#282C2A]">
                  {selectedMagnet.shortLabel} —{' '}
                  {cartridgeOut ? 'Cartridge Extracted' : 'Cartridge Seated'}
                </span>
              </div>
            </div>

            {/* Cartridge & Panel Action Controls */}
            <div className="border-t border-[#DEDFD8] bg-[#FCFCF9] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setCartridgeOut(!cartridgeOut)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border transition-colors ${
                    cartridgeOut
                      ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                      : 'bg-[#687A6B] text-[#FCFCF9] border-[#687A6B]'
                  }`}
                >
                  {cartridgeOut ? (
                    <>
                      <ArrowDownLeft className="w-3.5 h-3.5" />
                      <span>Seat cartridge</span>
                    </>
                  ) : (
                    <>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>Remove cartridge</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setPanelRemoved(!panelRemoved)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#DEDFD8] bg-[#F5F4EF] text-[#282C2A] hover:border-[#687A6B] transition-colors"
                >
                  <span>
                    {panelRemoved ? 'Align & mount panel' : 'Remove panel'}
                  </span>
                </button>
              </div>

              <span className="font-mono-tech text-[10px] text-[#737873] uppercase">
                Axis-aligned insertion
              </span>
            </div>
          </div>

          {/* Right: Magnet Configuration Selector & Comparison */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-4">
                Select Magnet Configuration
              </div>
              <div className="space-y-2.5">
                {MAGNET_OPTIONS.map((opt) => {
                  const active = opt.id === config.magnetConfig;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeConfig({ magnetConfig: opt.id })}
                      className={`w-full text-left p-4 border transition-colors ${
                        active
                          ? 'bg-[#F5F4EF] border-[#687A6B]'
                          : 'bg-transparent border-[#DEDFD8] hover:border-[#A88F70]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-[#282C2A]">
                          {opt.label}
                        </span>
                        {active && (
                          <span className="w-2 h-2 rounded-full bg-[#687A6B]" />
                        )}
                      </div>
                      <p className="text-xs text-[#737873] leading-relaxed">
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-4">
                Configuration Summary
              </div>
              <div className="divide-y divide-[#DEDFD8] text-xs">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#737873]">Configuration</span>
                  <span className="font-medium text-[#282C2A]">
                    {selectedMagnet.shortLabel}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#737873]">Magnet arrangement</span>
                  <span className="font-medium text-[#282C2A]">
                    {selectedMagnet.arrangement}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#737873]">Replacement</span>
                  <span className="font-medium text-[#282C2A]">
                    Serviceable cartridge concept
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#737873]">Retention</span>
                  <span className="font-medium text-[#282C2A]">
                    Conceptual mechanical retention
                  </span>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-[#737873]">Compatibility</span>
                  <span className="font-medium text-[#A88F70]">
                    Illustrative configuration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
