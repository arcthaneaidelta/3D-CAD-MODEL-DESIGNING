import { useRef, useState } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { RotateCw, Layers, RotateCcw, ArrowDownRight } from 'lucide-react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { MuteMatrixAssembly } from '../scenes/MuteMatrixAssembly';
import { PRODUCT_COMPONENTS, type ComponentId } from '../data/components';
import type { MuteMatrixConfig } from '../data/configurations';

interface HeroSectionProps {
  config: MuteMatrixConfig;
  onNavigate: (id: string) => void;
}

export function HeroSection({ config, onNavigate }: HeroSectionProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [selectedId, setSelectedId] = useState<ComponentId | null>(null);

  const selectedInfo = selectedId
    ? PRODUCT_COMPONENTS.find((c) => c.id === selectedId)
    : null;

  const handleResetCamera = () => {
    setSelectedId(null);
    setExploded(false);
    setAutoRotate(true);
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <section
      id="overview"
      className="relative min-h-screen pt-24 pb-16 lg:pt-28 lg:pb-20 flex items-center bg-[#F5F4EF] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 z-10"
          >
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-5">
              MuteSET / Product Development Concept
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] text-[#282C2A] mb-6">
              A modular connection system, engineered down to the last detail.
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#737873] max-w-lg mb-8">
              A conceptual exploration of precision-engineered plastic interfaces,
              interchangeable magnetic mounting components, and removable panel
              integration for the MuteMatrix aluminum frame system.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={() => onNavigate('assembly-explorer')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#282C2A] text-[#FCFCF9] text-sm font-medium hover:bg-[#687A6B] transition-colors rounded-[2px]"
              >
                <span>Explore the assembly</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('configurator')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-transparent border border-[#DEDFD8] text-[#282C2A] text-sm font-medium hover:border-[#687A6B] hover:text-[#687A6B] transition-colors rounded-[2px]"
              >
                <span>Configure the system</span>
              </button>
            </div>

            <div className="pt-6 border-t border-[#DEDFD8] flex items-center justify-between max-w-md">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#737873] uppercase">
                Interactive Product Concept / 3D Exploration
              </span>
              <span className="font-mono-tech text-[10px] text-[#687A6B]">
                01 — OVERVIEW
              </span>
            </div>
          </motion.div>

          {/* Right Live 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative h-[420px] sm:h-[520px] lg:h-[600px] w-full"
          >
            <CanvasWrapper
              className="w-full h-full"
              camera={{ position: [2.7, 1.85, 3.5], fov: 36 }}
            >
              <MuteMatrixAssembly
                config={config}
                explodeAmount={exploded ? 0.65 : 0}
                selectedComponent={selectedId}
                onSelectComponent={(id) =>
                  setSelectedId((prev) => (prev === id ? null : id))
                }
                autoRotate={autoRotate}
              />
              <ContactShadows
                position={[0, -1.05, 0]}
                opacity={0.28}
                scale={6}
                blur={2.4}
                far={2.5}
              />
              <OrbitControls
                ref={controlsRef}
                enablePan={false}
                minDistance={2.0}
                maxDistance={6.2}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 1.8}
              />
            </CanvasWrapper>

            {/* Selected Component Floating Annotation */}
            {selectedInfo && (
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-[#FCFCF9]/95 border border-[#DEDFD8] p-3.5 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-tech text-[10px] text-[#A88F70] uppercase tracking-wider">
                    {selectedInfo.number} / {selectedInfo.shortName}
                  </span>
                  <button
                    onClick={() => setSelectedId(null)}
                    className="font-mono-tech text-[10px] text-[#737873] hover:text-[#282C2A]"
                  >
                    CLEAR
                  </button>
                </div>
                <p className="text-xs text-[#282C2A] leading-relaxed">
                  {selectedInfo.purpose}
                </p>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              <div className="flex items-center gap-1.5 bg-[#FCFCF9]/90 border border-[#DEDFD8] p-1 pointer-events-auto">
                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    autoRotate
                      ? 'bg-[#687A6B] text-[#FCFCF9]'
                      : 'text-[#282C2A] hover:bg-[#EBEAE4]'
                  }`}
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Rotate</span>
                </button>
                <button
                  onClick={() => setExploded(!exploded)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    exploded
                      ? 'bg-[#687A6B] text-[#FCFCF9]'
                      : 'text-[#282C2A] hover:bg-[#EBEAE4]'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>Exploded view</span>
                </button>
                <button
                  onClick={handleResetCamera}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#282C2A] hover:bg-[#EBEAE4] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#737873] uppercase bg-[#F5F4EF]/85 px-2.5 py-1">
                Drag to rotate / Scroll to zoom
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
