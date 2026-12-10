import React, { useMemo, useRef, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

type TimberFinish = 'natural' | 'dark' | 'light';
type RoofFinish = 'dark' | 'natural';

interface ProductViewer3DProps {
  cabinName: string;
  width: number;
  depth: number;
  hasTerrace?: boolean;
  fallbackImage: string;
}

const TIMBER_COLORS: Record<TimberFinish, string> = {
  natural: '#C8A97E',
  dark: '#5C4A3B',
  light: '#E3D5BE',
};

const ROOF_COLORS: Record<RoofFinish, string> = {
  dark: '#2A2F2A',
  natural: '#8E7355',
};

const ProceduralCabin: React.FC<{
  width: number;
  depth: number;
  hasTerrace: boolean;
  timberColor: string;
  roofColor: string;
}> = ({ width, depth, hasTerrace, timberColor, roofColor }) => {
  // Normalize scale so any cabin fits comfortably in the 3D stage
  const scale = useMemo(() => {
    const maxDim = Math.max(width, depth, 4);
    return 4.2 / maxDim;
  }, [width, depth]);

  const w = width * scale;
  const d = depth * scale;
  const h = 2.1 * (scale * 1.15);
  const logCourses = 10;
  const logHeight = h / logCourses;
  const logThickness = 0.08;

  // Instanced horizontal logs for front/back and left/right walls
  const fbRef = useRef<THREE.InstancedMesh>(null);
  const lrRef = useRef<THREE.InstancedMesh>(null);

  useMemo(() => {
    const dummy = new THREE.Object3D();
    if (fbRef.current) {
      for (let i = 0; i < logCourses; i++) {
        // Front wall
        dummy.position.set(0, logHeight * (i + 0.5), d / 2);
        dummy.updateMatrix();
        fbRef.current.setMatrixAt(i * 2, dummy.matrix);
        // Back wall
        dummy.position.set(0, logHeight * (i + 0.5), -d / 2);
        dummy.updateMatrix();
        fbRef.current.setMatrixAt(i * 2 + 1, dummy.matrix);
      }
      fbRef.current.instanceMatrix.needsUpdate = true;
    }
    if (lrRef.current) {
      for (let i = 0; i < logCourses; i++) {
        // Left wall
        dummy.position.set(-w / 2, logHeight * (i + 0.5), 0);
        dummy.updateMatrix();
        lrRef.current.setMatrixAt(i * 2, dummy.matrix);
        // Right wall
        dummy.position.set(w / 2, logHeight * (i + 0.5), 0);
        dummy.updateMatrix();
        lrRef.current.setMatrixAt(i * 2 + 1, dummy.matrix);
      }
      lrRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [w, d, h, logCourses, logHeight]);

  const roofOverhang = 0.25;
  const roofPitchHeight = 0.75;
  const halfSpan = d / 2 + roofOverhang;
  const slopeLen = Math.sqrt(halfSpan * halfSpan + roofPitchHeight * roofPitchHeight);
  const slopeAngle = Math.atan2(roofPitchHeight, halfSpan);

  return (
    <group position={[0, -0.6, 0]}>
      {/* Base / Foundation */}
      <mesh position={[0, -0.05, hasTerrace ? 0.35 : 0]} receiveShadow>
        <boxGeometry args={[w + 0.5, 0.1, d + (hasTerrace ? 1.2 : 0.5)]} />
        <meshStandardMaterial color="#8A8578" roughness={0.9} />
      </mesh>

      {/* Optional Terrace Deck */}
      {hasTerrace && (
        <mesh position={[0, 0.03, d / 2 + 0.45]} receiveShadow>
          <boxGeometry args={[w + 0.15, 0.06, 0.9]} />
          <meshStandardMaterial color={timberColor} roughness={0.85} />
        </mesh>
      )}

      {/* Instanced Front/Back Log Courses (with slight overhang for interlocking corners) */}
      <instancedMesh ref={fbRef} args={[undefined, undefined, logCourses * 2]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.18, logHeight * 0.96, logThickness]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} />
      </instancedMesh>

      {/* Instanced Left/Right Log Courses */}
      <instancedMesh ref={lrRef} args={[undefined, undefined, logCourses * 2]} castShadow receiveShadow>
        <boxGeometry args={[logThickness, logHeight * 0.96, d + 0.18]} />
        <meshStandardMaterial color={timberColor} roughness={0.8} />
      </instancedMesh>

      {/* Entrance Double Door (Front) */}
      <group position={[-w * 0.18, h * 0.42, d / 2 + 0.045]}>
        <mesh>
          <boxGeometry args={[0.76, h * 0.82, 0.04]} />
          <meshStandardMaterial color="#2F3B32" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.05, 0.025]}>
          <boxGeometry args={[0.62, h * 0.65, 0.01]} />
          <meshStandardMaterial color="#A9C2C9" metalness={0.2} roughness={0.15} />
        </mesh>
      </group>

      {/* Front Architectural Window */}
      <group position={[w * 0.22, h * 0.52, d / 2 + 0.045]}>
        <mesh>
          <boxGeometry args={[0.85, h * 0.5, 0.04]} />
          <meshStandardMaterial color="#2F3B32" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[0.75, h * 0.42, 0.01]} />
          <meshStandardMaterial color="#A9C2C9" metalness={0.25} roughness={0.1} />
        </mesh>
      </group>

      {/* Side Window */}
      <group position={[w / 2 + 0.045, h * 0.55, 0]}>
        <mesh>
          <boxGeometry args={[0.04, h * 0.45, 0.7]} />
          <meshStandardMaterial color="#2F3B32" roughness={0.6} />
        </mesh>
        <mesh position={[0.025, 0, 0]}>
          <boxGeometry args={[0.01, h * 0.37, 0.6]} />
          <meshStandardMaterial color="#A9C2C9" metalness={0.25} roughness={0.1} />
        </mesh>
      </group>

      {/* Gabled Roof Panels */}
      <mesh
        position={[0, h + roofPitchHeight / 2, halfSpan / 2]}
        rotation={[slopeAngle, 0, 0]}
        castShadow
      >
        <boxGeometry args={[w + roofOverhang * 2, 0.08, slopeLen]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} />
      </mesh>
      <mesh
        position={[0, h + roofPitchHeight / 2, -halfSpan / 2]}
        rotation={[-slopeAngle, 0, 0]}
        castShadow
      >
        <boxGeometry args={[w + roofOverhang * 2, 0.08, slopeLen]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} />
      </mesh>
    </group>
  );
};

export const ProductViewer3D: React.FC<ProductViewer3DProps> = ({
  cabinName,
  width,
  depth,
  hasTerrace = false,
  fallbackImage,
}) => {
  const [timberFinish, setTimberFinish] = useState<TimberFinish>('natural');
  const [roofFinish, setRoofFinish] = useState<RoofFinish>('dark');
  const [webglError, setWebglError] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const resetCamera = () => {
    controlsRef.current?.reset();
  };

  if (webglError) {
    return (
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E5DED0]">
        <img src={fallbackImage} alt={cabinName} className="w-full h-full object-cover" />
        <div className="absolute bottom-4 left-4 bg-[#252A25]/85 text-[#F4F1E9] px-4 py-2 rounded-lg text-xs">
          3D preview unavailable on this device — showing architectural photograph.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#E5DED0]/45 rounded-2xl border border-[#E5DED0] overflow-hidden">
      <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-[#E5DED0]/60 to-[#F4F1E9]">
        <Suspense
          fallback={
            <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[#77786F]">
              Loading 3D Cabin Explorer...
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [4.6, 3.1, 4.8], fov: 40 }}
            onCreated={({ gl }) => {
              if (!gl) setWebglError(true);
            }}
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[6, 8, 5]} intensity={1.1} />
            <directionalLight position={[-5, 4, -4]} intensity={0.4} />
            <ProceduralCabin
              width={width}
              depth={depth}
              hasTerrace={hasTerrace}
              timberColor={TIMBER_COLORS[timberFinish]}
              roofColor={ROOF_COLORS[roofFinish]}
            />
            <OrbitControls
              ref={controlsRef}
              enablePan
              minDistance={3}
              maxDistance={10}
              maxPolarAngle={Math.PI / 2 - 0.05}
            />
          </Canvas>
        </Suspense>

        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset 3D camera"
          className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 text-[#252A25] text-xs font-medium hover:bg-[#35483B] hover:text-white transition-colors cursor-pointer shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset view</span>
        </button>

        <div className="absolute bottom-3 left-4 pointer-events-none">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#77786F] bg-[#F4F1E9]/85 px-3 py-1 rounded-full">
            Drag to rotate · Scroll to zoom
          </span>
        </div>
      </div>

      {/* Demonstration Visual Options */}
      <div className="p-4 sm:p-5 bg-white border-t border-[#E5DED0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#77786F]">
              Timber (Demo):
            </span>
            {(
              [
                { id: 'natural', label: 'Natural', hex: '#C8A97E' },
                { id: 'dark', label: 'Dark', hex: '#5C4A3B' },
                { id: 'light', label: 'Light', hex: '#E3D5BE' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTimberFinish(opt.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  timberFinish === opt.id
                    ? 'border-[#35483B] bg-[#35483B]/10 text-[#252A25] font-medium'
                    : 'border-[#E5DED0] text-[#77786F]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15"
                  style={{ backgroundColor: opt.hex }}
                />
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#77786F]">
              Roof (Demo):
            </span>
            {(
              [
                { id: 'dark', label: 'Dark' },
                { id: 'natural', label: 'Natural' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRoofFinish(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  roofFinish === opt.id
                    ? 'border-[#35483B] bg-[#35483B]/10 text-[#252A25] font-medium'
                    : 'border-[#E5DED0] text-[#77786F]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-[#77786F]">
          Illustrative 3D exploration — not an engineering CAD model.
        </p>
      </div>
    </div>
  );
};
