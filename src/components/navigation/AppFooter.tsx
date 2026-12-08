import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ContactModal } from '../dialogs/ContactModal';

export function AppFooter() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <footer className="border-t border-[#E5E3DC] bg-[#EFEEE8]/65 px-6 py-10 text-[#202C35]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 bg-[#202C35]" aria-hidden="true" />
              <span className="font-serif-editorial text-xl tracking-tight text-[#202C35]">RigorLens</span>
            </div>
            <p className="mt-2 font-serif-editorial text-base italic text-[#737A78]">
              "Better curriculum comparisons begin with better evidence."
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#737A78]">
              An evidence-first early childhood curriculum rigor comparison workspace demonstrating transparent coding, blind human validation, and citable deliverables.
            </p>
          </div>

          <div>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              Research Workspace
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link to="/app/methodology" className="text-[#202C35] hover:underline">
                  Research methodology
                </Link>
              </li>
              <li>
                <Link to="/app/evidence" className="text-[#202C35] hover:underline">
                  Evidence library
                </Link>
              </li>
              <li>
                <Link to="/app/methodology" className="text-[#202C35] hover:underline">
                  Data protection
                </Link>
              </li>
              <li>
                <Link to="/app/framework" className="text-[#202C35] hover:underline">
                  Documentation & Framework
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-data text-[11px] uppercase tracking-wider text-[#737A78]">
              Contact & Inquiries
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#737A78]">
              Preview how the review workflow operates on your curriculum corpus.
            </p>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="mt-3 border border-[#202C35] bg-white px-3.5 py-2 text-xs font-medium text-[#202C35] hover:bg-[#202C35] hover:text-white transition-colors"
            >
              Discuss a curriculum review
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#E5E3DC] pt-6 text-[11px] text-[#737A78] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-data">RigorLens Prototype v1.2-demo</span>
            <span>·</span>
            <span>Illustrative demonstration only — does not contain actual Acelero curriculum findings.</span>
          </div>
          <span>© 2026 RigorLens Curriculum Research Prototype</span>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </footer>
  );
}
