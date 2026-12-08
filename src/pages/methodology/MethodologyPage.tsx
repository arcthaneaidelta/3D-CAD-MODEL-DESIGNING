import { AlertTriangle, Check, Copy, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { AuditEvent } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

export default function MethodologyPage() {
  const aiConfig = useRigorStore((s) => s.aiConfig);
  const prompts = useRigorStore((s) => s.prompts);
  const auditEvents = useRigorStore((s) => s.auditEvents);
  const complianceChecks = useRigorStore((s) => s.complianceChecks);
  const updatePromptDraft = useRigorStore((s) => s.updatePromptDraft);
  const toggleComplianceCheck = useRigorStore((s) => s.toggleComplianceCheck);

  const [activePromptId, setActivePromptId] = useState(prompts[0]?.id ?? '');
  const [showDiff, setShowDiff] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<AuditEvent | null>(auditEvents[0] ?? null);
  const [markedCompliant, setMarkedCompliant] = useState(false);

  const activePrompt = prompts.find((p) => p.id === activePromptId) ?? prompts[0];
  const allRequiredChecked = complianceChecks.every((c) => !c.required || c.checked);

  const handleCopyPrompt = () => {
    if (!activePrompt) return;
    navigator.clipboard?.writeText(activePrompt.currentText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1600);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          METHODOLOGY, AI TRANSPARENCY & AUDIT TRAIL
        </span>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          AI Documentation, Prompts & Data Protection
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#737A78]">
          Documents the AI configuration, prompt versions, chronological audit log, and data-protection safeguards. Illustrative settings are strictly distinguished from verified enterprise account terms.
        </p>
      </div>

      {/* 17.1 AI Model Documentation */}
      <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">AI Model Documentation</h2>
          <span className="border border-[#DDD0B0] bg-[#F6F1E4] px-2.5 py-0.5 font-mono-data text-[10px] text-[#745B29]">
            ILLUSTRATIVE CONFIGURATION — NOT AN ACTIVE ENTERPRISE CONNECTION
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-3">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">AI Provider</span>
            <p className="mt-1 font-medium text-[#202C35]">{aiConfig.provider}</p>
          </div>
          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-3">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Model Identifier</span>
            <p className="mt-1 font-mono-data text-[#202C35]">{aiConfig.modelIdentifier}</p>
          </div>
          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-3">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Account Type</span>
            <p className="mt-1 text-[#202C35]">{aiConfig.accountType}</p>
          </div>
          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-3">
            <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Versions & Date</span>
            <p className="mt-1 font-mono-data text-[#202C35]">
              {aiConfig.frameworkVersion} · {aiConfig.promptVersion} · {aiConfig.analysisDate}
            </p>
          </div>
        </div>
        <p className="text-xs text-[#745B29] bg-[#F6F1E4] border border-[#DDD0B0] p-3">
          <strong>Data-use terms verification note:</strong> {aiConfig.dataUseTermsStatus}
        </p>
      </section>

      {/* 17.4 Data Protection Panel & Pre-Analysis Compliance Checklist */}
      <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
          <div className="flex items-center gap-2">
            {markedCompliant && allRequiredChecked ? (
              <ShieldCheck className="h-5 w-5 text-[#2F684E]" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-[#A96F58]" />
            )}
            <h2 className="font-serif-editorial text-xl text-[#202C35]">
              Data Protection & Pre-Analysis Compliance Checklist
            </h2>
          </div>
          <span
            className={`border px-2.5 py-0.5 font-mono-data text-[10px] ${
              markedCompliant && allRequiredChecked
                ? 'border-[#B9D2C4] bg-[#EBF3EE] text-[#26543F]'
                : 'border-[#DFBCB0] bg-[#F7ECE8] text-[#8B422E]'
            }`}
          >
            {markedCompliant && allRequiredChecked
              ? 'Simulated Pre-Check Complete (Demo Only)'
              : 'Compliance Blocked Until All Checks Completed'}
          </span>
        </div>

        <div className="space-y-2">
          {complianceChecks.map((chk) => (
            <label
              key={chk.id}
              className="flex items-start gap-3 border border-[#E5E3DC] bg-[#F6F5F0] p-3 text-xs cursor-pointer hover:bg-[#EFEEE8]"
            >
              <input
                type="checkbox"
                checked={chk.checked}
                onChange={() => {
                  toggleComplianceCheck(chk.id);
                  setMarkedCompliant(false);
                }}
                className="mt-0.5"
              />
              <div>
                <p className="font-medium text-[#202C35]">{chk.label}</p>
                <p className="mt-0.5 text-[#737A78]">{chk.description}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-[11px] text-[#737A78]">
            Demo disclaimer: Completing this simulated checklist demonstrates governance workflow only and does not establish a live compliant enterprise AI connection.
          </p>
          <button
            type="button"
            disabled={!allRequiredChecked}
            onClick={() => setMarkedCompliant(true)}
            className="bg-[#202C35] px-4 py-2 text-xs font-medium text-white hover:bg-[#31414D] disabled:bg-[#C5B9A5]"
          >
            {allRequiredChecked
              ? 'Mark simulated workflow compliant (demo)'
              : 'Complete all checks to enable'}
          </button>
        </div>
      </section>

      {/* 17.2 Interactive Prompt Library */}
      <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
          <div>
            <h2 className="font-serif-editorial text-xl text-[#202C35]">Prompt Library (8 Task Templates)</h2>
            <p className="text-xs text-[#737A78]">Read, copy, edit local drafts, and compare prompt versions.</p>
          </div>
          {activePrompt && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDiff(!showDiff)}
                className="border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-1.5 text-xs font-medium text-[#202C35]"
              >
                {showDiff ? 'Hide version compare' : `Compare ${activePrompt.previousVersion} vs ${activePrompt.currentVersion}`}
              </button>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1 border border-[#202C35] bg-white px-3 py-1.5 text-xs font-medium text-[#202C35]"
              >
                {copiedPrompt ? <Check className="h-3.5 w-3.5 text-[#2F684E]" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedPrompt ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-1.5 lg:col-span-4">
            {prompts.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePromptId(p.id)}
                className={`block w-full border px-3 py-2.5 text-left text-xs ${
                  activePrompt?.id === p.id
                    ? 'border-[#202C35] bg-[#202C35] text-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0] text-[#202C35] hover:bg-[#EFEEE8]'
                }`}
              >
                <span className="font-mono-data text-[10px] opacity-80">{p.category}</span>
                <p className="font-medium mt-0.5">{p.title}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 space-y-3">
            {activePrompt && (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#202C35]">{activePrompt.purpose}</span>
                  <span className="font-mono-data text-[#829589]">{activePrompt.currentVersion}</span>
                </div>

                {showDiff ? (
                  <div className="grid gap-3 md:grid-cols-2 text-xs">
                    <div className="border border-[#DFBCB0] bg-[#F7ECE8]/40 p-3">
                      <span className="font-mono-data text-[10px] uppercase text-[#8B422E]">
                        Previous ({activePrompt.previousVersion})
                      </span>
                      <p className="mt-2 font-mono-data whitespace-pre-wrap text-[#202C35]">
                        {activePrompt.previousText}
                      </p>
                    </div>
                    <div className="border border-[#B9D2C4] bg-[#EBF3EE]/40 p-3">
                      <span className="font-mono-data text-[10px] uppercase text-[#26543F]">
                        Current ({activePrompt.currentVersion})
                      </span>
                      <p className="mt-2 font-mono-data whitespace-pre-wrap text-[#202C35]">
                        {activePrompt.currentText}
                      </p>
                    </div>
                  </div>
                ) : (
                  <textarea
                    rows={7}
                    aria-label="Editable local prompt draft"
                    value={activePrompt.currentText}
                    onChange={(e) => updatePromptDraft(activePrompt.id, e.target.value)}
                    className="w-full border border-[#E5E3DC] bg-[#F6F5F0] p-3 font-mono-data text-xs leading-relaxed text-[#202C35]"
                  />
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 17.3 Chronological Audit Log */}
      <section className="border border-[#E5E3DC] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-3">
          <h2 className="font-serif-editorial text-xl text-[#202C35]">
            Chronological Audit Log ({auditEvents.length} events)
          </h2>
          <span className="font-mono-data text-[11px] text-[#737A78]">
            Every state change logs automatically
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="max-h-80 space-y-2 overflow-y-auto pr-1 lg:col-span-7">
            {auditEvents.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                className={`flex w-full items-start justify-between gap-3 border p-3 text-left text-xs ${
                  selectedEvent?.id === ev.id
                    ? 'border-[#202C35] bg-[#EFEEE8]'
                    : 'border-[#E5E3DC] bg-[#F6F5F0]/60 hover:bg-white'
                }`}
              >
                <div>
                  <span className="font-mono-data text-[10px] uppercase text-[#829589]">{ev.type}</span>
                  <p className="font-medium text-[#202C35]">{ev.summary}</p>
                </div>
                <span className="shrink-0 font-mono-data text-[10px] text-[#737A78]">{ev.timestamp}</span>
              </button>
            ))}
          </div>

          <div className="border border-[#E5E3DC] bg-[#F6F5F0] p-4 lg:col-span-5 text-xs space-y-2">
            {selectedEvent ? (
              <>
                <span className="font-mono-data text-[10px] uppercase text-[#737A78]">Event Details</span>
                <h3 className="font-serif-editorial text-lg text-[#202C35]">{selectedEvent.type}</h3>
                <p><strong>Target:</strong> {selectedEvent.target}</p>
                <p><strong>Actor:</strong> {selectedEvent.actor}</p>
                <p><strong>Timestamp:</strong> {selectedEvent.timestamp}</p>
                <p className="border-t border-[#E5E3DC] pt-2 text-[#737A78]">
                  {selectedEvent.details || selectedEvent.summary}
                </p>
              </>
            ) : (
              <div className="flex items-center gap-2 text-[#737A78]">
                <AlertTriangle className="h-4 w-4" />
                <span>Select an audit event to inspect details.</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
