import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRigorStore } from '../../store/useRigorStore';

export function IntroGuideModal() {
  const open = useRigorStore((s) => s.introModalOpen);
  const setDismissed = useRigorStore((s) => s.setIntroDismissed);
  const setOpen = useRigorStore((s) => s.setIntroModalOpen);
  const navigate = useNavigate();

  if (!open) return null;

  const steps = [
    {
      num: '01',
      title: 'Explore the research project',
      desc: 'Review the illustrative corpus, proposed 5-dimension rigor framework, and unit matching audit trail.',
      route: '/app/overview',
      cta: 'Open Overview',
    },
    {
      num: '02',
      title: 'Open an illustrative construct comparison',
      desc: 'Inspect how AI-assisted coding and dimension ratings roll up into the evidence-linked Rigor Matrix.',
      route: '/app/matrix',
      cta: 'Open Rigor Matrix',
    },
    {
      num: '03',
      title: 'Inspect the evidence and validation process',
      desc: 'Complete a blind human coding sample before AI ratings are revealed, then trace findings into the final report.',
      route: '/app/validation',
      cta: 'Open Validation Studio',
    },
  ];

  const handleClose = () => {
    setDismissed(true);
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202C35]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-guide-title"
    >
      <div className="w-full max-w-2xl border border-[#E5E3DC] bg-white p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DC] pb-4">
          <div>
            <span className="inline-block border border-[#DDD0B0] bg-[#F6F1E4] px-2 py-0.5 font-mono-data text-[11px] text-[#745B29]">
              DEMO DATA — NOT ACTUAL ACELERO FINDINGS
            </span>
            <h2 id="intro-guide-title" className="mt-2 font-serif-editorial text-2xl text-[#202C35]">
              Welcome to the RigorLens Research Workspace
            </h2>
            <p className="mt-1 text-sm text-[#737A78]">
              Explore the complete curriculum rigor methodology in three guided steps—no account or backend required.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 text-[#737A78] hover:text-[#202C35]"
            aria-label="Close introduction"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 divide-y divide-[#E5E3DC] border border-[#E5E3DC] bg-[#F6F5F0]">
          {steps.map((s) => (
            <div key={s.num} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="font-mono-data text-xs font-medium text-[#829589]">{s.num}</span>
                <div>
                  <h3 className="text-sm font-semibold text-[#202C35]">{s.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#737A78]">{s.desc}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  navigate(s.route);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#E5E3DC] bg-white px-3 py-1.5 text-xs font-medium text-[#202C35] hover:bg-[#EFEEE8]"
              >
                {s.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#737A78]">
            <CheckCircle2 className="h-4 w-4 text-[#829589]" />
            <span>Session edits persist locally in your browser.</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="bg-[#202C35] px-5 py-2 text-xs font-medium text-white hover:bg-[#31414D]"
          >
            Explore demo
          </button>
        </div>
      </div>
    </div>
  );
}
