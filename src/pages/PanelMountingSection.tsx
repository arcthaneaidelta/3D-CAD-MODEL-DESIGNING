import { useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import { PANEL_OPTIONS, type MuteMatrixConfig } from '../data/configurations';

interface PanelMountingSectionProps {
  config: MuteMatrixConfig;
  onChangeConfig: (patch: Partial<MuteMatrixConfig>) => void;
}

const MOUNTING_AREAS = [
  {
    id: 'panel-interface',
    title: 'Panel-side interface',
    detail:
      'Mounts to the rear corners of the removable panel, providing a repeatable registration boss and ferromagnetic target.',
  },
  {
    id: 'frame-receiver',
    title: 'Frame-side receiver',
    detail:
      'Integrated into the corner casing to support panel weight and guide the panel-side interface into alignment.',
  },
  {
    id: 'magnetic-engagement',
    title: 'Magnetic engagement area',
    detail:
      'Aligns the replaceable magnet cartridge with the panel interface for controlled, tool-free holding.',
  },
  {
    id: 'alignment-surface',
    title: 'Alignment surface',
    detail:
      'Lead-in chamfered edges naturally center the panel as it approaches the aluminum frame.',
  },
  {
    id: 'retention-area',
    title: 'Retention area',
    detail:
      'Prevents unintended lateral shifting while allowing deliberate manual panel removal.',
  },
];

export function PanelMountingSection({
  config,
  onChangeConfig,
}: PanelMountingSectionProps) {
  const [panelRemoved, setPanelRemoved] = useState(false);
  const [selectedArea, setSelectedArea] = useState(MOUNTING_AREAS[0]);

  const activePanel =
    PANEL_OPTIONS.find((p) => p.id === config.panelType) ?? PANEL_OPTIONS[0];

  return (
    <section
      id="panel-mounting"
      className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            06 / Removable Panel Mounting System
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            A cleaner connection. A simpler panel change.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            Demonstrating how removable panels are received, aligned, supported,
            and detached without tools—preserving the clean perimeter of the
            aluminum frame.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3D Panel Installation / Removal */}
          <div className="lg:col-span-7 bg-[#F5F4EF] border border-[#DEDFD8]">
            <div className="h-[400px] sm:h-[480px] w-full relative">
              <CanvasWrapper
                className="w-full h-full"
                camera={{ position: [2.6, 1.7, 3.4], fov: 36 }}
              >
                <MuteMatrixAssembly
                  config={config}
                  panelRemoved={panelRemoved}
                  selectedComponent={
                    panelRemoved ? 'panel-receiver' : 'removable-panel'
                  }
                />
                <ContactShadows
                  position={[0, -1.0, 0]}
                  opacity={0.22}
                  scale={6}
                  blur={2.2}
                />
                <OrbitControls
                  enablePan={false}
                  minDistance={1.8}
                  maxDistance={5.6}
                />
              </CanvasWrapper>

              <div className="absolute top-3.5 left-3.5 bg-[#FCFCF9]/95 border border-[#DEDFD8] px-3 py-1.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#687A6B]">
                  {panelRemoved
                    ? 'Panel Removed — Receivers Exposed'
                    : `${activePanel.label} — Installed`}
                </span>
              </div>
            </div>

            <div className="border-t border-[#DEDFD8] bg-[#FCFCF9] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setPanelRemoved(false)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border transition-colors ${
                    !panelRemoved
                      ? 'bg-[#687A6B] text-[#FCFCF9] border-[#687A6B]'
                      : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                  }`}
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>Install panel</span>
                </button>
                <button
                  onClick={() => setPanelRemoved(true)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border transition-colors ${
                    panelRemoved
                      ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                      : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                  }`}
                >
                  <ArrowUpFromLine className="w-3.5 h-3.5" />
                  <span>Remove panel</span>
                </button>
              </div>
              <span className="font-mono-tech text-[10px] text-[#737873] uppercase">
                Illustrative surface category
              </span>
            </div>
          </div>

          {/* Right: Panel Type Selector & Interface Inspection */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-3">
                Conceptual Panel Category
              </div>
              <div className="space-y-2">
                {PANEL_OPTIONS.map((opt) => {
                  const active = opt.id === config.panelType;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeConfig({ panelType: opt.id })}
                      className={`w-full text-left p-3.5 border transition-colors flex items-center justify-between ${
                        active
                          ? 'bg-[#F5F4EF] border-[#687A6B]'
                          : 'bg-transparent border-[#DEDFD8] hover:border-[#A88F70]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-[#282C2A]">
                          {opt.label}
                        </div>
                        <div className="text-xs text-[#737873] mt-0.5">
                          {opt.description}
                        </div>
                      </div>
                      <span
                        className="w-4 h-4 rounded-full border border-[#DEDFD8] shrink-0"
                        style={{ backgroundColor: opt.color }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-3">
                Mounting Interface Inspection
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {MOUNTING_AREAS.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => setSelectedArea(area)}
                    className={`px-2.5 py-1.5 text-[11px] border transition-colors ${
                      selectedArea.id === area.id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8]'
                    }`}
                  >
                    {area.title}
                  </button>
                ))}
              </div>
              <div className="p-3.5 bg-[#F5F4EF] border border-[#DEDFD8]">
                <div className="font-mono-tech text-[10px] text-[#A88F70] uppercase mb-1">
                  {selectedArea.title}
                </div>
                <p className="text-xs text-[#282C2A] leading-relaxed">
                  {selectedArea.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
