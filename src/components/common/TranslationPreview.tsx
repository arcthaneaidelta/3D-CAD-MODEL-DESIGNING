import React, { useState } from 'react';
import { Copy, Check, Download, Mail, Send, X } from 'lucide-react';
import { CandidateAnswers } from '../../types';
import {
  generateEmployerEmail,
  mapAnswersToTranslations,
} from '../../features/translations/mapper';

interface TranslationPreviewProps {
  answers: CandidateAnswers;
  jobTitle: string;
  companyName: string;
  compact?: boolean;
}

export const TranslationPreview: React.FC<TranslationPreviewProps> = ({
  answers,
  jobTitle,
  companyName,
  compact = false,
}) => {
  const [targetLang, setTargetLang] = useState<'de' | 'en'>('de');
  const [copied, setCopied] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailSentToast, setEmailSentToast] = useState(false);

  const rows = mapAnswersToTranslations(answers);
  const displayRows = compact ? rows.slice(0, 6) : rows;
  const emailPreview = generateEmployerEmail(jobTitle, companyName, answers, targetLang);

  const buildPlainText = () => {
    const header =
      targetLang === 'de'
        ? `EUROBRIDGE Bewerbungsübersicht — ${jobTitle} (${companyName})\n`
        : `EUROBRIDGE Application Summary — ${jobTitle} (${companyName})\n`;
    const body = rows
      .map((r) =>
        targetLang === 'de'
          ? `${r.labelDe}: ${r.valueDe}`
          : `${r.labelEn}: ${r.valueEn}`
      )
      .join('\n');
    return `${header}\n${body}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildPlainText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([buildPlainText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eurobridge-summary-${answers.fullName.toLowerCase().replace(/\s+/g, '-')}-${targetLang}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendSimulatedEmail = () => {
    setEmailModalOpen(false);
    setEmailSentToast(true);
    setTimeout(() => setEmailSentToast(false), 3000);
  };

  return (
    <div className="bg-white border border-[#E8E6DE] rounded-xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#F7F6F1] border-b border-[#E8E6DE]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#24483F]">
            Translation Engine
          </span>
          <span className="text-xs text-[#747A74]">HU → {targetLang.toUpperCase()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E8E6DE] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setTargetLang('de')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                targetLang === 'de'
                  ? 'bg-[#24483F] text-white'
                  : 'text-[#747A74] hover:text-[#292D2A]'
              }`}
            >
              German
            </button>
            <button
              type="button"
              onClick={() => setTargetLang('en')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                targetLang === 'en'
                  ? 'bg-[#24483F] text-white'
                  : 'text-[#747A74] hover:text-[#292D2A]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E8E6DE] bg-white text-xs font-medium text-[#292D2A] hover:bg-[#F7F6F1]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#47765C]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {!compact && (
            <>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E8E6DE] bg-white text-xs font-medium text-[#292D2A] hover:bg-[#F7F6F1]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.TXT</span>
              </button>
              <button
                type="button"
                onClick={() => setEmailModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Preview Email</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E8E6DE]">
        <div className="p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#747A74] mb-3">
            Original Hungarian Answers (HU)
          </p>
          <dl className="space-y-2.5">
            {displayRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-xs">
                <dt className="text-[#747A74]">{row.labelHu}:</dt>
                <dd className="font-medium text-[#292D2A] sm:text-right">{row.valueHu}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p-4 sm:p-5 bg-[#F7F6F1]/40">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#24483F] mb-3">
            Translated Employer Summary ({targetLang === 'de' ? 'DE' : 'EN'})
          </p>
          <dl className="space-y-2.5">
            {displayRows.map((row, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 text-xs">
                <dt className="text-[#747A74]">
                  {targetLang === 'de' ? row.labelDe : row.labelEn}:
                </dt>
                <dd className="font-semibold text-[#24483F] sm:text-right">
                  {targetLang === 'de' ? row.valueDe : row.valueEn}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {emailSentToast && (
        <div className="px-4 py-2.5 bg-[#47765C] text-white text-xs font-medium flex items-center justify-between">
          <span>Simulated email preview dispatched to {companyName} (Demo Mode — no real email sent).</span>
        </div>
      )}

      {emailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="bg-white border border-[#E8E6DE] rounded-xl max-w-xl w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-serif text-xl text-[#292D2A]">Employer Email Preview</h4>
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="p-1.5 rounded-lg text-[#747A74] hover:bg-[#F7F6F1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mb-3 p-3 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE] text-xs">
              <span className="text-[#747A74]">Subject: </span>
              <span className="font-semibold text-[#292D2A]">{emailPreview.subject}</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs text-[#292D2A] bg-[#F7F6F1]/50 border border-[#E8E6DE] rounded-lg p-4 max-h-72 overflow-y-auto leading-relaxed mb-4">
              {emailPreview.body}
            </pre>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#747A74]">
                Simulated preview — no external email is sent.
              </span>
              <button
                type="button"
                onClick={handleSendSimulatedEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Demo Email</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
