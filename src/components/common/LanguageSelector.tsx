import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { Language } from '../../types';

const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: 'hu', label: 'HU — Magyar', short: 'HU' },
  { code: 'de', label: 'DE — Deutsch', short: 'DE' },
  { code: 'en', label: 'EN — English', short: 'EN' },
];

export const LanguageSelector: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const { language, setLanguage } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[2];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
          dark
            ? 'border-[#82998A]/40 text-[#F7F6F1] hover:bg-white/10'
            : 'border-[#E8E6DE] text-[#292D2A] bg-white hover:border-[#24483F]/40'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#82998A]" />
        <span>{current.short}</span>
        <ChevronDown className="w-3 h-3 opacity-70" />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-1.5 w-40 bg-white border border-[#E8E6DE] rounded-xl shadow-sm py-1 z-50"
        >
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="option"
              aria-selected={language === lang.code}
              onClick={() => {
                setLanguage(lang.code);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors ${
                language === lang.code
                  ? 'bg-[#F7F6F1] text-[#24483F] font-semibold'
                  : 'text-[#292D2A] hover:bg-[#F7F6F1]'
              }`}
            >
              <span>{lang.label}</span>
              {language === lang.code && <Check className="w-3.5 h-3.5 text-[#24483F]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
