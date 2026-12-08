import { Info, X } from 'lucide-react';
import { useState } from 'react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState(
    'Interested in reviewing the RigorLens research workflow, validation methodology, and deliverable structure.'
  );
  const [simulatedPreview, setSimulatedPreview] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202C35]/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="w-full max-w-lg border border-[#E5E3DC] bg-white p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DC] pb-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              Local Demo Panel
            </p>
            <h2 id="contact-modal-title" className="mt-1 font-serif-editorial text-2xl text-[#202C35]">
              Discuss a curriculum review
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#737A78] hover:text-[#202C35]"
            aria-label="Close contact panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 border border-[#DDD0B0] bg-[#F6F1E4] p-3 text-xs text-[#745B29]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <strong>Nonfunctional demonstration form:</strong> This frontend-only demo does not send emails, store inquiries externally, or connect to a backend service.
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="demo-contact-name" className="block text-xs font-medium text-[#202C35]">
              Your name (optional local preview)
            </label>
            <input
              id="demo-contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Curriculum Review Lead"
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2 text-sm text-[#202C35]"
            />
          </div>
          <div>
            <label htmlFor="demo-contact-org" className="block text-xs font-medium text-[#202C35]">
              Organization
            </label>
            <input
              id="demo-contact-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="e.g., Early Childhood Research Partner"
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2 text-sm text-[#202C35]"
            />
          </div>
          <div>
            <label htmlFor="demo-contact-msg" className="block text-xs font-medium text-[#202C35]">
              Editable inquiry note
            </label>
            <textarea
              id="demo-contact-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full border border-[#E5E3DC] bg-[#F6F5F0] px-3 py-2 text-sm text-[#202C35]"
            />
          </div>
        </div>

        {simulatedPreview && (
          <div className="mt-4 border border-[#E5E3DC] bg-[#EFEEE8] p-3 text-xs text-[#202C35]">
            <p className="font-medium">Local preview only — message NOT transmitted</p>
            <p className="mt-1 text-[#737A78]">
              No external endpoint is configured in this demo build. Please contact the reviewer directly through your procurement channel.
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#E5E3DC] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#E5E3DC] px-4 py-2 text-xs font-medium text-[#202C35] hover:bg-[#F6F5F0]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => setSimulatedPreview(true)}
            className="bg-[#202C35] px-4 py-2 text-xs font-medium text-white hover:bg-[#31414D]"
          >
            Preview local draft (not sent)
          </button>
        </div>
      </div>
    </div>
  );
}
