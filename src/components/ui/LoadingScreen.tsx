import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 350 : 1350;

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, duration);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, duration + 320);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[200] bg-[#F5F4EF] flex flex-col items-center justify-between py-12 px-6 transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Preparing your performance environment"
    >
      <div className="w-full flex justify-end">
        <button
          onClick={onComplete}
          className="text-xs font-medium text-[#858982] hover:text-[#20362F] transition-colors px-3 py-1.5 rounded-lg"
        >
          Skip intro
        </button>
      </div>

      <div className="flex flex-col items-center text-center max-w-md w-full">
        <div className="animate-fade-in-up">
          <Logo variant="dark" size="lg" />
        </div>
        <p className="mt-4 text-xs font-semibold tracking-[0.22em] uppercase text-[#20362F]/80">
          Performance, in motion.
        </p>

        {/* Minimal animated performance trajectory */}
        <div className="mt-8 w-64 h-12 relative">
          <svg viewBox="0 0 260 48" className="w-full h-full overflow-visible" fill="none">
            <path
              d="M 8 36 Q 68 36, 108 20 T 192 16 T 252 10"
              stroke="#E7E6E0"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 8 36 Q 68 36, 108 20 T 192 16 T 252 10"
              stroke="#20362F"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="320"
              strokeDashoffset="320"
              style={{
                animation: 'drawLine 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />
            <circle cx="8" cy="36" r="3" fill="#91A594" />
            <circle cx="108" cy="20" r="3" fill="#91A594" />
            <circle cx="192" cy="16" r="3" fill="#91A594" />
            <circle cx="252" cy="10" r="4" fill="#20362F" />
          </svg>
        </div>
      </div>

      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#858982]">
        Preparing your performance environment
      </p>

      <style>{`
        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
};
