import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CAPTIONS = [
  'Initializing product environment',
  'Preparing structural assembly',
  'Loading mounting components',
  'Aligning magnetic interfaces',
  'Finalizing visualization',
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timers: number[] = [];
    CAPTIONS.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setStep(idx);
        }, idx * 420)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setVisible(false);
      }, 2200)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, 2650)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F4EF] px-6"
        >
          <div className="flex flex-col items-center max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <div className="font-heading text-2xl sm:text-3xl font-medium tracking-tight text-[#282C2A]">
                MuteMatrix
              </div>
              <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#737873] mt-1.5 uppercase">
                Modular Mounting System
              </div>
            </motion.div>

            {/* Minimal technical assembly illustration */}
            <div className="w-56 h-40 relative flex items-center justify-center mb-10">
              <svg
                viewBox="0 0 220 150"
                className="w-full h-full overflow-visible"
                fill="none"
              >
                {/* Step 0: Base aluminum extrusion line */}
                <motion.line
                  x1="30"
                  y1="25"
                  x2="190"
                  y2="25"
                  stroke="#AEB4B4"
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />

                {/* Step 1: Remaining frame elements */}
                <motion.path
                  d="M190 25 L190 125 L30 125 L30 25"
                  stroke="#AEB4B4"
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: step >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />

                {/* Step 2: Corner connection points & plastic casings */}
                {[
                  [24, 19],
                  [178, 19],
                  [24, 113],
                  [178, 113],
                ].map(([x, y], i) => (
                  <motion.rect
                    key={i}
                    x={x}
                    y={y}
                    width="18"
                    height="18"
                    rx="2"
                    fill="#D2D1CA"
                    stroke="#737873"
                    strokeWidth="1"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{
                      opacity: step >= 2 ? 1 : 0,
                      scale: step >= 2 ? 1 : 0.6,
                    }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                  />
                ))}

                {/* Step 3: Magnetic components inside corners */}
                {[
                  [33, 28],
                  [187, 28],
                  [33, 122],
                  [187, 122],
                ].map(([cx, cy], i) => (
                  <motion.circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="3"
                    fill="#A88F70"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: step >= 3 ? 1 : 0,
                      scale: step >= 3 ? 1 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  />
                ))}

                {/* Step 4: Translucent panel settling */}
                <motion.rect
                  x="38"
                  y="33"
                  width="144"
                  height="84"
                  rx="2"
                  fill="#687A6B"
                  fillOpacity="0.12"
                  stroke="#687A6B"
                  strokeWidth="1"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{
                    opacity: step >= 4 ? 1 : 0,
                    y: step >= 4 ? 0 : -6,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
            </div>

            {/* Thin progress indicator */}
            <div className="w-full max-w-xs">
              <div className="h-[1px] w-full bg-[#DEDFD8] overflow-hidden">
                <motion.div
                  className="h-full bg-[#687A6B]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${((step + 1) / CAPTIONS.length) * 100}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[#737873] tracking-wide">
                  {CAPTIONS[step]}
                </span>
                <span className="font-mono-tech text-[11px] text-[#A88F70]">
                  0{step + 1} / 0{CAPTIONS.length}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
