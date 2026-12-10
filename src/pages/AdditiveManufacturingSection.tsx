import { useState } from 'react';
import { OrbitControls } from '@react-three/drei';
import { CanvasWrapper } from '../components/ui/CanvasWrapper';
import { FDM_MATERIALS } from '../data/materials';

const PRINTING_TOPICS = [
  {
    num: '01',
    title: 'Wall thickness',
    desc: 'Evaluated according to structural requirements, perimeter loop count, and nozzle width.',
  },
  {
    num: '02',
    title: 'Print orientation',
    desc: 'Determines layer-line direction, bending strength of retention tabs, and surface quality.',
  },
  {
    num: '03',
    title: 'Support optimization',
    desc: 'Chamfered overhangs reduce or eliminate internal support material inside magnet pockets.',
  },
  {
    num: '04',
    title: 'Tolerance and fitment',
    desc: 'Clearance allowances for mating aluminum extrusion faces and sliding cartridges.',
  },
  {
    num: '05',
    title: 'Material selection',
    desc: 'Matching polymer thermal, stiffness, and wear characteristics to functional needs.',
  },
  {
    num: '06',
    title: 'Material efficiency',
    desc: 'Targeted rib and wall geometry avoids unnecessary mass and print time.',
  },
];

const ORIENTATIONS = [
  {
    id: 'A',
    label: 'Orientation A — Flat Base',
    rotation: [0, 0, 0] as [number, number, number],
    explanation:
      'Maximizes bed adhesion and XY dimensional accuracy for the aluminum frame pocket. Minimal supports required.',
    supports: 'Minimal (internal chamfer only)',
  },
  {
    id: 'B',
    label: 'Orientation B — Side Profile',
    rotation: [Math.PI / 2, 0, 0] as [number, number, number],
    explanation:
      'Aligns layer lines along the retention tab bending axis for higher clip durability, at the cost of overhang supports.',
    supports: 'Moderate (under receiver flange)',
  },
  {
    id: 'C',
    label: 'Orientation C — 45° Angled',
    rotation: [Math.PI / 4, 0.3, 0] as [number, number, number],
    explanation:
      'Balances surface finish across visible faces while distributing shear loads diagonally across layers.',
    supports: 'High (requires angled support grid)',
  },
];

const CHECKLIST = [
  'Geometry reviewed',
  'Print orientation considered',
  'Wall thickness evaluated',
  'Tolerance strategy considered',
  'Support requirements reviewed',
  'Material selection considered',
  'Prototype testing required',
];

export function AdditiveManufacturingSection() {
  const [orientationIdx, setOrientationIdx] = useState(0);
  const [materialId, setMaterialId] = useState('petg');

  const currentOrientation = ORIENTATIONS[orientationIdx];
  const currentMaterial =
    FDM_MATERIALS.find((m) => m.id === materialId) ?? FDM_MATERIALS[1];

  return (
    <section
      id="additive-manufacturing"
      className="py-20 lg:py-28 bg-[#EBEAE4] border-t border-[#DEDFD8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A88F70] uppercase mb-3">
            07 / Design for Additive Manufacturing
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-medium text-[#282C2A] mb-4">
            Designed to be printed. Not just designed to look good.
          </h2>
          <p className="text-[15px] text-[#737873] leading-relaxed">
            Every plastic component is evaluated for FDM 3D printing—balancing
            wall thickness, layer orientation, support minimization, and
            serviceable tolerances.
          </p>
        </div>

        {/* 6 Engineering Topics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {PRINTING_TOPICS.map((topic) => (
            <div
              key={topic.num}
              className="bg-[#FCFCF9] border border-[#DEDFD8] p-5"
            >
              <div className="font-mono-tech text-[11px] text-[#A88F70] mb-1.5">
                {topic.num}
              </div>
              <h3 className="font-heading text-base font-medium text-[#282C2A] mb-2">
                {topic.title}
              </h3>
              <p className="text-xs text-[#737873] leading-relaxed">
                {topic.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Print Orientation + Material Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Print Orientation 3D */}
          <div className="lg:col-span-6 bg-[#F5F4EF] border border-[#DEDFD8] flex flex-col">
            <div className="border-b border-[#DEDFD8] bg-[#FCFCF9] px-5 py-3.5 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#737873]">
                Interactive Print Orientation
              </span>
              <span className="font-mono-tech text-[10px] text-[#687A6B]">
                FDM BUILD PLATE
              </span>
            </div>

            <div className="h-[320px] w-full relative">
              <CanvasWrapper
                className="w-full h-full"
                camera={{ position: [1.6, 1.3, 1.8], fov: 35 }}
              >
                {/* Build plate */}
                <mesh position={[0, -0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[2.2, 2.2]} />
                  <meshStandardMaterial color="#DEDFD8" roughness={0.9} />
                </mesh>
                <gridHelper
                  args={[2.2, 11, '#AEB4B4', '#D2D1CA']}
                  position={[0, -0.348, 0]}
                />

                {/* Conceptual Casing Component */}
                <group rotation={currentOrientation.rotation}>
                  <mesh castShadow>
                    <boxGeometry args={[0.55, 0.32, 0.45]} />
                    <meshStandardMaterial color="#D2D1CA" roughness={0.65} />
                  </mesh>
                  <mesh position={[0.18, 0.12, 0]}>
                    <boxGeometry args={[0.25, 0.16, 0.45]} />
                    <meshStandardMaterial color="#C7C6BE" roughness={0.65} />
                  </mesh>
                </group>

                <OrbitControls enablePan={false} minDistance={1.2} maxDistance={3.5} />
              </CanvasWrapper>
            </div>

            <div className="p-5 border-t border-[#DEDFD8] bg-[#FCFCF9] space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {ORIENTATIONS.map((ori, idx) => (
                  <button
                    key={ori.id}
                    onClick={() => setOrientationIdx(idx)}
                    className={`py-2 px-2.5 text-xs font-medium border transition-colors ${
                      orientationIdx === idx
                        ? 'bg-[#282C2A] text-[#FCFCF9] border-[#282C2A]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8]'
                    }`}
                  >
                    Orientation {ori.id}
                  </button>
                ))}
              </div>
              <div className="text-xs text-[#282C2A] leading-relaxed">
                {currentOrientation.explanation}
              </div>
              <div className="font-mono-tech text-[11px] text-[#737873]">
                Illustrative support preview:{' '}
                <span className="text-[#A88F70]">{currentOrientation.supports}</span>
              </div>
            </div>
          </div>

          {/* Material Selector */}
          <div className="lg:col-span-6 bg-[#FCFCF9] border border-[#DEDFD8] p-6 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873] mb-4">
                FDM Material Comparison
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {FDM_MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => setMaterialId(mat.id)}
                    className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                      materialId === mat.id
                        ? 'bg-[#687A6B] text-[#FCFCF9] border-[#687A6B]'
                        : 'bg-[#F5F4EF] text-[#282C2A] border-[#DEDFD8] hover:border-[#687A6B]'
                    }`}
                  >
                    {mat.name}
                  </button>
                ))}
              </div>

              <div className="border-t border-[#DEDFD8] pt-5 space-y-4">
                <div>
                  <h3 className="font-heading text-lg font-medium text-[#282C2A]">
                    {currentMaterial.name}
                  </h3>
                  <div className="font-mono-tech text-[11px] text-[#A88F70]">
                    {currentMaterial.subtitle}
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase text-[#737873] block mb-0.5">
                      General Characteristics
                    </span>
                    <p className="text-[#282C2A] leading-relaxed">
                      {currentMaterial.characteristics}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase text-[#737873] block mb-0.5">
                      Typical Use Cases
                    </span>
                    <p className="text-[#282C2A] leading-relaxed">
                      {currentMaterial.useCases}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase text-[#737873] block mb-0.5">
                      Printing Considerations
                    </span>
                    <p className="text-[#737873] leading-relaxed">
                      {currentMaterial.printingConsiderations}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase text-[#737873] block mb-0.5">
                      Potential Limitations
                    </span>
                    <p className="text-[#737873] leading-relaxed">
                      {currentMaterial.limitations}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manufacturing Summary Checklist */}
        <div className="bg-[#FCFCF9] border border-[#DEDFD8] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#737873]">
              Manufacturing Readiness Checklist
            </span>
            <span className="font-mono-tech text-[10px] text-[#A88F70] uppercase">
              Status: Conceptual Review
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CHECKLIST.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-3 bg-[#F5F4EF] border border-[#DEDFD8] text-xs"
              >
                <span className="text-[#282C2A]">{item}</span>
                <span className="font-mono-tech text-[9px] text-[#687A6B] uppercase">
                  Review
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
