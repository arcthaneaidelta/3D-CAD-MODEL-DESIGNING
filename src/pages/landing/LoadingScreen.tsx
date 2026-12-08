import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(18);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(58), 250);
    const t2 = setTimeout(() => setProgress(88), 750);
    const t3 = setTimeout(() => {
      setProgress(100);
      setFading(true);
    }, 1250);
    const t4 = setTimeout(() => {
      onComplete();
    }, 1600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F5F0] px-6 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Preparing your research workspace"
    >
      <div className="w-full max-w-md">
        {/* Stacked thin document layers sliding into alignment */}
        <div className="relative mx-auto mb-8 h-20 w-44" aria-hidden="true">
          <div
            className="absolute inset-x-4 top-0 h-14 border border-[#E5E3DC] bg-[#EFEEE8] transition-transform duration-700"
            style={{ transform: `translate3d(${progress < 50 ? '-12px' : '0px'}, 0, 0)` }}
          />
          <div
            className="absolute inset-x-2 top-2 h-14 border border-[#C5B9A5] bg-white transition-transform duration-700"
            style={{ transform: `translate3d(${progress < 50 ? '10px' : '0px'}, 0, 0)` }}
          />
          <div className="absolute inset-x-0 top-4 flex h-14 items-center justify-between border border-[#202C35]/20 bg-white px-4">
            <span className="font-mono-data text-[10px] text-[#737A78]">PY24-25</span>
            <span className="h-px flex-1 mx-2 bg-[#E5E3DC]" />
            <span className="font-mono-data text-[10px] text-[#829589]">PY25-26</span>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="inline-block h-3 w-3 bg-[#202C35]" aria-hidden="true" />
            <span className="font-serif-editorial text-3xl tracking-tight text-[#202C35]">RigorLens</span>
          </div>

          {/* Thin animated line */}
          <div className="mt-5 h-px w-full bg-[#E5E3DC] overflow-hidden">
            <div
              className="h-full bg-[#202C35] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono-data text-[11px] text-[#737A78]">
            <span>preparing your research workspace</span>
            <span>{progress}%</span>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-6 text-[11px] text-[#737A78] underline hover:text-[#202C35]"
          >
            Enter immediately
          </button>
        </div>
      </div>
    </div>
  );
}
