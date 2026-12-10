import React, { useEffect, useState } from 'react';

const MESSAGES = [
  'Preparing your workspace',
  'Organising financial data',
  'Building your reporting environment',
  'Almost ready',
];

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(12);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setMsgIndex(1);
      setProgress(42);
    }, 320);
    const t2 = setTimeout(() => {
      setMsgIndex(2);
      setProgress(74);
    }, 680);
    const t3 = setTimeout(() => {
      setMsgIndex(3);
      setProgress(100);
    }, 1020);
    const t4 = setTimeout(() => {
      setExiting(true);
    }, 1250);
    const t5 = setTimeout(() => {
      onComplete();
    }, 1550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#29463C] text-[#FFFDF9] transition-all duration-300 ${
        exiting ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
      aria-live="polite"
    >
      {/* Subtle animated financial line */}
      <svg
        className="w-64 h-12 mb-6 opacity-40"
        viewBox="0 0 260 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 4 38 L 48 32 L 88 35 L 134 20 L 178 24 L 222 10 L 256 6"
          stroke="#B18B5E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="300"
          strokeDashoffset={300 - progress * 3}
          style={{ transition: 'stroke-dashoffset 0.35s ease-out' }}
        />
      </svg>

      <h1 className="font-serif-display text-4xl sm:text-5xl tracking-[0.22em] text-[#FFFDF9] mb-2">
        FINSARIO
      </h1>
      <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#DDE1D9] mb-8">
        FINANCIAL CLARITY, DELIVERED.
      </p>

      <div className="w-56 h-[2px] bg-[#FFFDF9]/15 overflow-hidden rounded-full mb-3">
        <div
          className="h-full bg-[#B18B5E] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-[#DDE1D9]/80 h-4">{MESSAGES[msgIndex]}</p>
    </div>
  );
};
