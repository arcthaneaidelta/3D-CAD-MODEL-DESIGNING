import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import type { AssemblyLayerId, ComponentId } from '../data/components';
import { PANEL_OPTIONS, type MuteMatrixConfig } from '../data/configurations';

export interface MuteMatrixAssemblyProps {
  config: MuteMatrixConfig;
  explodeAmount?: number; // 0 = assembled, 1 = fully exploded
  selectedComponent?: ComponentId | null;
  onSelectComponent?: (id: ComponentId) => void;
  visibleLayers?: Record<AssemblyLayerId, boolean>;
  cartridgeOut?: boolean;
  panelRemoved?: boolean;
  sectionalCutaway?: boolean;
  autoRotate?: boolean;
  scale?: number;
}

const DEFAULT_LAYERS: Record<AssemblyLayerId, boolean> = {
  structure: true,
  plastic: true,
  magnetic: true,
  mounting: true,
  panels: true,
};

const CORNERS: { pos: [number, number]; sx: number; sy: number }[] = [
  { pos: [1.05, 0.72], sx: 1, sy: 1 },
  { pos: [-1.05, 0.72], sx: -1, sy: 1 },
  { pos: [-1.05, -0.72], sx: -1, sy: -1 },
  { pos: [1.05, -0.72], sx: 1, sy: -1 },
];

export function MuteMatrixAssembly({
  config,
  explodeAmount = 0,
  selectedComponent = null,
  onSelectComponent,
  visibleLayers = DEFAULT_LAYERS,
  cartridgeOut = false,
  panelRemoved = false,
  sectionalCutaway = false,
  autoRotate = false,
  scale = 1,
}: MuteMatrixAssemblyProps) {
  const rootRef = useRef<THREE.Group>(null);
  const smoothExplode = useRef(explodeAmount);
  const smoothCartridge = useRef(cartridgeOut ? 1 : 0);
  const smoothPanel = useRef(panelRemoved ? 1 : 0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothExplode.current = THREE.MathUtils.lerp(
      smoothExplode.current,
      explodeAmount,
      dt * 6
    );
    smoothCartridge.current = THREE.MathUtils.lerp(
      smoothCartridge.current,
      cartridgeOut ? 1 : 0,
      dt * 6
    );
    smoothPanel.current = THREE.MathUtils.lerp(
      smoothPanel.current,
      panelRemoved ? 1 : 0,
      dt * 5
    );

    if (autoRotate && rootRef.current) {
      rootRef.current.rotation.y += dt * 0.14;
    }
  });

  const isHighlighted = (id: ComponentId) => selectedComponent === id;
  const isMuted = (id: ComponentId) =>
    selectedComponent !== null && selectedComponent !== id;

  const getEmissive = (id: ComponentId) =>
    isHighlighted(id) ? '#687A6B' : '#000000';
  const getEmissiveIntensity = (id: ComponentId) =>
    isHighlighted(id) ? 0.28 : 0;

  const panelSpec =
    PANEL_OPTIONS.find((p) => p.id === config.panelType) ?? PANEL_OPTIONS[0];

  // Offsets for exploded view
  const casingZ = explodeAmount * 0.26;
  const cartridgeZ = explodeAmount * 0.56 + (cartridgeOut ? 0.32 : 0);
  const capZ = explodeAmount * 0.78 + (cartridgeOut ? 0.42 : 0);
  const receiverZ = explodeAmount * 0.44;
  const panelInterfaceZ = explodeAmount * 0.92 + (panelRemoved ? 0.65 : 0);
  const panelZ = explodeAmount * 1.18 + (panelRemoved ? 0.78 : 0);

  const casingScale = config.casingProfile === 'extended' ? 1.16 : 1.0;

  const magnetOffsets: number[] =
    config.magnetConfig === 'single'
      ? [0]
      : config.magnetConfig === 'dual'
      ? [-0.038, 0.038]
      : [-0.052, 0, 0.052];

  return (
    <group ref={rootRef} scale={scale}>
      {/* 01 — ALUMINUM STRUCTURAL FRAME */}
      {visibleLayers.structure && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectComponent?.('aluminum-frame');
          }}
        >
          {/* Top & Bottom horizontal extrusions */}
          {[0.72, -0.72].map((y, idx) => (
            <group key={`h-${idx}`} position={[0, y, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[2.22, 0.09, 0.09]} />
                <meshStandardMaterial
                  color="#AEB4B4"
                  metalness={0.78}
                  roughness={0.28}
                  emissive={getEmissive('aluminum-frame')}
                  emissiveIntensity={getEmissiveIntensity('aluminum-frame')}
                  transparent={isMuted('aluminum-frame')}
                  opacity={isMuted('aluminum-frame') ? 0.45 : 1}
                />
              </mesh>
              {/* Subtle extrusion T-slot groove */}
              <mesh position={[0, 0, 0.046]}>
                <boxGeometry args={[2.0, 0.022, 0.005]} />
                <meshStandardMaterial color="#7C8282" metalness={0.6} roughness={0.4} />
              </mesh>
            </group>
          ))}

          {/* Left & Right vertical extrusions */}
          {[-1.05, 1.05].map((x, idx) => (
            <group key={`v-${idx}`} position={[x, 0, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.09, 1.35, 0.09]} />
                <meshStandardMaterial
                  color="#AEB4B4"
                  metalness={0.78}
                  roughness={0.28}
                  emissive={getEmissive('aluminum-frame')}
                  emissiveIntensity={getEmissiveIntensity('aluminum-frame')}
                  transparent={isMuted('aluminum-frame')}
                  opacity={isMuted('aluminum-frame') ? 0.45 : 1}
                />
              </mesh>
              <mesh position={[0, 0, 0.046]}>
                <boxGeometry args={[0.022, 1.25, 0.005]} />
                <meshStandardMaterial color="#7C8282" metalness={0.6} roughness={0.4} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* CORNER ASSEMBLIES (02 Casing, 03 Cartridge, 04 Cap, 05 Receiver, 06 Interface) */}
      {CORNERS.map((corner, cIdx) => (
        <group key={`corner-${cIdx}`} position={[corner.pos[0], corner.pos[1], 0]}>
          {/* Exploded alignment guide line */}
          {explodeAmount > 0.05 && (
            <Line
              points={[
                [0, 0, 0],
                [0, 0, panelZ],
              ]}
              color="#A88F70"
              lineWidth={1}
              dashed
              dashSize={0.04}
              gapSize={0.03}
              transparent
              opacity={0.55}
            />
          )}

          {/* 02 — PLASTIC CORNER CASING */}
          {visibleLayers.plastic && (
            <group
              position={[0, 0, casingZ]}
              scale={[casingScale, casingScale, 1]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent?.('corner-casing');
              }}
            >
              {/* Main L-shaped corner housing */}
              <mesh castShadow receiveShadow position={[0, 0, 0.03]}>
                <boxGeometry args={[0.22, 0.22, 0.14]} />
                <meshStandardMaterial
                  color="#D2D1CA"
                  roughness={0.68}
                  metalness={0.06}
                  emissive={getEmissive('corner-casing')}
                  emissiveIntensity={getEmissiveIntensity('corner-casing')}
                  transparent={isMuted('corner-casing') || sectionalCutaway}
                  opacity={
                    sectionalCutaway ? 0.35 : isMuted('corner-casing') ? 0.4 : 1
                  }
                />
              </mesh>
              {/* Wrap-around flange */}
              <mesh
                castShadow
                receiveShadow
                position={[-corner.sx * 0.08, -corner.sy * 0.08, 0.02]}
              >
                <boxGeometry args={[0.14, 0.14, 0.11]} />
                <meshStandardMaterial
                  color="#C7C6BE"
                  roughness={0.7}
                  metalness={0.05}
                  transparent={isMuted('corner-casing') || sectionalCutaway}
                  opacity={
                    sectionalCutaway ? 0.35 : isMuted('corner-casing') ? 0.4 : 1
                  }
                />
              </mesh>
            </group>
          )}

          {/* 03 — MAGNETIC CARTRIDGE + MAGNET INSERTS */}
          {visibleLayers.magnetic && (
            <group
              position={[0, 0, 0.07 + cartridgeZ]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent?.('magnetic-cartridge');
              }}
            >
              {/* Cartridge body */}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.15, 0.11, 0.055]} />
                <meshStandardMaterial
                  color="#9FA39B"
                  roughness={0.55}
                  metalness={0.12}
                  emissive={getEmissive('magnetic-cartridge')}
                  emissiveIntensity={getEmissiveIntensity('magnetic-cartridge')}
                  transparent={isMuted('magnetic-cartridge')}
                  opacity={isMuted('magnetic-cartridge') ? 0.4 : 1}
                />
              </mesh>

              {/* Individual Magnet Inserts */}
              {magnetOffsets.map((mx, mIdx) => (
                <mesh
                  key={`mag-${mIdx}`}
                  position={[mx, 0, 0.018]}
                  rotation={[Math.PI / 2, 0, 0]}
                  castShadow
                >
                  <cylinderGeometry args={[0.02, 0.02, 0.026, 20]} />
                  <meshStandardMaterial
                    color="#555A5E"
                    metalness={0.85}
                    roughness={0.22}
                  />
                </mesh>
              ))}
            </group>
          )}

          {/* 04 — MAGNET RETENTION CAP */}
          {visibleLayers.magnetic && (
            <group
              position={[0, 0, 0.11 + capZ]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent?.('retention-cap');
              }}
            >
              {config.retentionConcept === 'cap' ? (
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.16, 0.12, 0.018]} />
                  <meshStandardMaterial
                    color="#A88F70"
                    roughness={0.45}
                    metalness={0.35}
                    emissive={getEmissive('retention-cap')}
                    emissiveIntensity={getEmissiveIntensity('retention-cap')}
                    transparent={isMuted('retention-cap')}
                    opacity={isMuted('retention-cap') ? 0.4 : 1}
                  />
                </mesh>
              ) : (
                /* Mechanical locking feature */
                <group>
                  <mesh castShadow position={[0, 0.055, 0]}>
                    <boxGeometry args={[0.14, 0.022, 0.024]} />
                    <meshStandardMaterial
                      color="#A88F70"
                      roughness={0.45}
                      metalness={0.35}
                      emissive={getEmissive('retention-cap')}
                      emissiveIntensity={getEmissiveIntensity('retention-cap')}
                    />
                  </mesh>
                  <mesh castShadow position={[0, -0.055, 0]}>
                    <boxGeometry args={[0.14, 0.022, 0.024]} />
                    <meshStandardMaterial
                      color="#A88F70"
                      roughness={0.45}
                      metalness={0.35}
                      emissive={getEmissive('retention-cap')}
                      emissiveIntensity={getEmissiveIntensity('retention-cap')}
                    />
                  </mesh>
                </group>
              )}
            </group>
          )}

          {/* 05 — PANEL RECEIVER */}
          {visibleLayers.mounting && (
            <group
              position={[-corner.sx * 0.04, -corner.sy * 0.04, 0.14 + receiverZ]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent?.('panel-receiver');
              }}
            >
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.11, 0.11, 0.032]} />
                <meshStandardMaterial
                  color="#B8B7AF"
                  roughness={0.6}
                  metalness={0.1}
                  emissive={getEmissive('panel-receiver')}
                  emissiveIntensity={getEmissiveIntensity('panel-receiver')}
                  transparent={isMuted('panel-receiver')}
                  opacity={isMuted('panel-receiver') ? 0.4 : 1}
                />
              </mesh>
            </group>
          )}

          {/* 06 — PANEL-SIDE MOUNTING INTERFACE */}
          {visibleLayers.mounting && (
            <group
              position={[-corner.sx * 0.04, -corner.sy * 0.04, 0.18 + panelInterfaceZ]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent?.('panel-interface');
              }}
            >
              <mesh castShadow receiveShadow>
                <cylinderGeometry args={[0.038, 0.045, 0.028, 20]} />
                <meshStandardMaterial
                  color="#687A6B"
                  roughness={0.5}
                  metalness={0.2}
                  emissive={getEmissive('panel-interface')}
                  emissiveIntensity={getEmissiveIntensity('panel-interface')}
                  transparent={isMuted('panel-interface')}
                  opacity={isMuted('panel-interface') ? 0.4 : 1}
                />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* 07 — REMOVABLE PANEL */}
      {visibleLayers.panels && (
        <group
          position={[0, 0, 0.215 + panelZ]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectComponent?.('removable-panel');
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.06, 1.4, 0.026]} />
            <meshStandardMaterial
              color={panelSpec.color}
              roughness={config.panelType === 'acoustic' ? 0.88 : 0.45}
              metalness={config.panelType === 'decorative' ? 0.15 : 0.04}
              transparent
              opacity={
                isMuted('removable-panel')
                  ? 0.25
                  : panelSpec.opacity
              }
              emissive={getEmissive('removable-panel')}
              emissiveIntensity={getEmissiveIntensity('removable-panel')}
            />
          </mesh>
          {/* Subtle perimeter reveal bevel */}
          <mesh position={[0, 0, 0.014]}>
            <boxGeometry args={[1.98, 1.32, 0.002]} />
            <meshStandardMaterial
              color="#FCFCF9"
              transparent
              opacity={0.18}
              roughness={0.6}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
