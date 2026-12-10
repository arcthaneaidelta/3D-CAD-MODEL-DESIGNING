import { useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { RotateCcw, Layers, Check } from 'lucide-react';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import {
  CASING_OPTIONS,
  MAGNET_OPTIONS,
  PANEL_OPTIONS,
  RETENTION_OPTIONS,
  type MuteMatrixConfig,
} from '../data/configurations';

interface ConfiguratorSectionProps {
  config: MuteMatrixConfig;
  onChangeConfig: (patch: Partial<MuteMatrixConfig>) => void;
  onResetConfig: () => void;
}

export function ConfiguratorSection({
  config,
  onChangeConfig,
  onResetConfig,
}: ConfiguratorSectionProps) {
  const [explode, setExplode] = useState(false);

  const casingLabel =
    CASING_OPTIONS.find((c) => c.id === config.casingProfile)?.label ?? '';
  const magnetLabel =
    MAGNET_OPTIONS.find((m) => m.id === config.magnetConfig)?.shortLabel ?? '';
  const panelLabel =
    PANEL_OPTIONS.find((p) => p.id === config.panelType)?.label ?? '';
  const retentionLabel =
    RETENTION_OPTIONS.find((r) => r.id === config.retentionConcept)?.label ??
    '';

  return (
    <section
      id="configurator"
      className="py-20 lg:py-28 bg-[#F5F4EF] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
              Signature Feature / System Configurator
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-3">
              Configure the MuteMatrix assembly.
            </h2>
            <p className="text-[15px] text-[#737873] leading-relaxed">
              Adjust casing profile, magnetic cartridge arrangement, panel
              category, and retention concept. All changes update the live 3D
              assembly immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setExplode(!explode)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border transition-colors ${
                explode
                  ? 'bg-[#687A6B] text-[#FCFCF9] border-[#687A6B]'
                  : 'bg-[#FCFCF9] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{explode ? 'Restore assembly' : 'Explode assembly'}</span>
            </button>
            <button
              onClick={() => {
                setExplode(false);
                onResetConfig();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#FCFCF9] text-[#737873] border border-[#DEDFD8] hover:text-[#282C2A] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset configuration</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Large 3D Viewer */}
          <div className="lg:col-span-7 bg-[#EBEAE4] border border-[#DEDFD8] min-h-[420px] sm:min-h-[520px] relative">
            <CanvasWrapper
              className="w-full h-full min-h-[420px] sm:min-h-[520px]"
              camera={{ position: [2.7, 1.8, 3.5], fov: 36 }}
            >
              <MuteMatrixAssembly
                config={config}
                explodeAmount={explode ? 0.65 : 0}
              />
              <ContactShadows
                position={[0, -1.05, 0]}
                opacity={0.22}
                scale={6}
                blur={2.2}
              />
              <OrbitControls
                enablePan={false}
                minDistance={1.8}
                maxDistance={5.8}
              />
            </CanvasWrapper>
          </div>

          {/* Right: Configuration Controls */}
          <div className="lg:col-span-5 bg-[#FCFCF9] border border-[#DEDFD8] p-6 space-y-6">
            {/* A. Casing */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-2.5">
                A. Casing Profile
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CASING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => onChangeConfig({ casingProfile: opt.id })}
                    className={`p-3 text-left border text-xs transition-colors ${
                      config.casingProfile === opt.id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    <div className="font-medium">{opt.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* B. Magnetic Arrangement */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-2.5">
                B. Magnetic Arrangement
              </div>
              <div className="grid grid-cols-3 gap-2">
                {MAGNET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => onChangeConfig({ magnetConfig: opt.id })}
                    className={`p-3 text-left border text-xs transition-colors ${
                      config.magnetConfig === opt.id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    <div className="font-medium">{opt.shortLabel}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* C. Panel Type */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-2.5">
                C. Panel Type
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PANEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => onChangeConfig({ panelType: opt.id })}
                    className={`p-3 text-left border text-xs transition-colors ${
                      config.panelType === opt.id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    <div className="font-medium">{opt.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* D. Retention Concept */}
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-2.5">
                D. Retention Concept
              </div>
              <div className="grid grid-cols-2 gap-2">
                {RETENTION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => onChangeConfig({ retentionConcept: opt.id })}
                    className={`p-3 text-left border text-xs transition-colors ${
                      config.retentionConcept === opt.id
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    <div className="font-medium">{opt.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="pt-4 border-t border-[#DEDFD8]">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#687A6B] mb-2.5 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>Active Configuration Summary</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs bg-[#F5F4EF] p-3 border border-[#DEDFD8]">
                <div>
                  <span className="text-[#737873] block text-[11px]">Casing</span>
                  <span className="font-medium text-[#282C2A]">{casingLabel}</span>
                </div>
                <div>
                  <span className="text-[#737873] block text-[11px]">Magnets</span>
                  <span className="font-medium text-[#282C2A]">{magnetLabel}</span>
                </div>
                <div>
                  <span className="text-[#737873] block text-[11px]">Panel</span>
                  <span className="font-medium text-[#282C2A]">{panelLabel}</span>
                </div>
                <div>
                  <span className="text-[#737873] block text-[11px]">Retention</span>
                  <span className="font-medium text-[#282C2A]">{retentionLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
