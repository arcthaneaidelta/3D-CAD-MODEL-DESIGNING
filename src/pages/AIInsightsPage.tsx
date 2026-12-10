import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ANALYSIS_STEPS = [
  'Reviewing revenue movements...',
  'Comparing operating expenses...',
  'Analysing cash flow...',
  'Preparing financial observations...',
];

export const AIInsightsPage: React.FC = () => {
  const {
    currentUser,
    selectedCompany,
    generateAiCommentary,
    toggleAddCommentaryToReport,
    updateAiAllowance,
    resetAiUsage,
    addToast,
  } = useApp();

  const [loadingStep, setLoadingStep] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const isAdmin = currentUser?.role === 'admin';
  const c = selectedCompany;
  const remaining = Math.max(0, c.aiAllowance - c.aiUsed);

  const handleGenerate = () => {
    if (remaining <= 0) {
      addToast('Allowance reached', `Monthly AI limit (${c.aiAllowance}) reached for ${c.name}.`, 'error');
      return;
    }
    setLoadingStep(0);
    setTimeout(() => setLoadingStep(1), 260);
    setTimeout(() => setLoadingStep(2), 520);
    setTimeout(() => setLoadingStep(3), 780);
    setTimeout(() => {
      generateAiCommentary(c.id);
      setLoadingStep(null);
    }, 1050);
  };

  const handleCopy = () => {
    const text = [
      `Performance overview: ${c.aiCommentary.performanceOverview}`,
      `What needs attention: ${c.aiCommentary.whatNeedsAttention}`,
      `Cash position: ${c.aiCommentary.cashPosition}`,
      `Suggested actions:\n- ${c.aiCommentary.suggestedActions.join('\n- ')}`,
    ].join('\n\n');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    addToast('Commentary copied', 'Copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#B18B5E] font-semibold mb-1">
            Simulated AI Financial Analyst
          </p>
          <h1 className="font-serif-display text-3xl text-[#252B28]">
            Understand what changed. And why it matters.
          </h1>
          <p className="text-sm text-[#777D75] mt-1">
            {c.name} · {c.reportingPeriod} · Figures as at {c.figuresAsAt}
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loadingStep !== null || remaining <= 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] disabled:opacity-50 cursor-pointer self-start"
        >
          <Sparkles className="w-4 h-4" />
          {loadingStep !== null ? ANALYSIS_STEPS[loadingStep] : 'Generate commentary'}
        </button>
      </div>

      {/* Commentary Output */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DDE1D9]">
          <p className="text-xs text-[#777D75]">
            Simulated demonstration content · Last generated: {c.aiCommentary.generatedAt}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#527B60]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy commentary'}
            </button>
            <button
              onClick={() => toggleAddCommentaryToReport(c.id)}
              className={`px-3 py-1.5 rounded-[7px] border text-xs font-medium cursor-pointer ${
                c.aiCommentary.addedToReport
                  ? 'bg-[#527B60]/15 border-[#527B60] text-[#527B60]'
                  : 'border-[#DDE1D9] hover:bg-[#ECEDE6]'
              }`}
            >
              {c.aiCommentary.addedToReport ? 'Added to report ✓' : 'Add to report'}
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#29463C] mb-2">
              Performance overview
            </h2>
            <p className="text-sm text-[#252B28] leading-relaxed">
              {c.aiCommentary.performanceOverview}
            </p>
          </div>
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B46E60] mb-2">
              What needs attention
            </h2>
            <p className="text-sm text-[#252B28] leading-relaxed">
              {c.aiCommentary.whatNeedsAttention}
            </p>
          </div>
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#29463C] mb-2">
              Cash position
            </h2>
            <p className="text-sm text-[#252B28] leading-relaxed">
              {c.aiCommentary.cashPosition}
            </p>
          </div>
          <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B18B5E] mb-2">
              Suggested actions
            </h2>
            <ul className="text-sm text-[#252B28] space-y-1.5 list-disc pl-4">
              {c.aiCommentary.suggestedActions.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Admin Usage Limits */}
      {isAdmin && (
        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-base text-[#252B28]">
                AI Usage &amp; Allowance ({c.name})
              </h2>
              <p className="text-xs text-[#777D75] mt-0.5 font-mono-num">
                Monthly allowance: {c.aiAllowance} · Used: {c.aiUsed} · Remaining: {remaining}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => updateAiAllowance(c.id, c.aiAllowance === 100 ? 40 : 100)}
                className="px-3 py-1.5 rounded-[7px] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
              >
                Toggle allowance ({c.aiAllowance === 100 ? '40' : '100'})
              </button>
              <button
                onClick={() => resetAiUsage(c.id)}
                className="px-3 py-1.5 rounded-[7px] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer"
              >
                Reset usage counter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
