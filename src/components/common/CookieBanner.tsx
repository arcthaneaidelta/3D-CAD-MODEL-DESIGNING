import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const CookieBanner: React.FC = () => {
  const {
    cookiePreferences,
    setCookiePreferences,
    cookieModalOpen,
    setCookieModalOpen,
  } = useAppStore();

  const [analytics, setAnalytics] = useState(cookiePreferences.analytics);
  const [marketing, setMarketing] = useState(cookiePreferences.marketing);

  const showBanner = !cookiePreferences.consented;

  const acceptAll = () => {
    setCookiePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      consented: true,
    });
    setCookieModalOpen(false);
  };

  const rejectNonEssential = () => {
    setCookiePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      consented: true,
    });
    setCookieModalOpen(false);
  };

  const saveCustom = () => {
    setCookiePreferences({
      necessary: true,
      analytics,
      marketing,
      consented: true,
    });
    setCookieModalOpen(false);
  };

  return (
    <>
      {showBanner && !cookieModalOpen && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 bg-white border border-[#E8E6DE] rounded-xl p-5 shadow-md">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#24483F] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#24483F] mb-1">
                Cookie Preferences
              </p>
              <p className="text-xs text-[#747A74] leading-relaxed mb-4">
                We use cookies to improve your experience and understand how our platform is used.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-3.5 py-2 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F] transition-colors"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="px-3.5 py-2 rounded-lg border border-[#E8E6DE] text-[#292D2A] text-xs font-medium hover:bg-[#F7F6F1] transition-colors"
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="px-3 py-2 text-xs font-medium text-[#24483F] underline underline-offset-4 hover:text-[#1B362F]"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {cookieModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white border border-[#E8E6DE] rounded-xl max-w-md w-full p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl text-[#292D2A]">Cookie Settings</h3>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="p-1.5 rounded-lg text-[#747A74] hover:bg-[#F7F6F1]"
                aria-label="Close cookie settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start justify-between gap-4 p-3 rounded-lg bg-[#F7F6F1] border border-[#E8E6DE]">
                <div>
                  <p className="text-sm font-semibold text-[#292D2A]">Necessary Cookies</p>
                  <p className="text-xs text-[#747A74] mt-0.5">
                    Required for language preference, saved jobs, and demo state.
                  </p>
                </div>
                <span className="text-xs font-medium text-[#47765C] shrink-0">Always on</span>
              </div>

              <label className="flex items-start justify-between gap-4 p-3 rounded-lg border border-[#E8E6DE] cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#292D2A]">Analytics Cookies</p>
                  <p className="text-xs text-[#747A74] mt-0.5">
                    Helps us understand how visitors navigate job listings.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#24483F]"
                />
              </label>

              <label className="flex items-start justify-between gap-4 p-3 rounded-lg border border-[#E8E6DE] cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-[#292D2A]">Marketing Cookies</p>
                  <p className="text-xs text-[#747A74] mt-0.5">
                    Used to measure recruitment campaign effectiveness.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#24483F]"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="px-4 py-2 rounded-lg border border-[#E8E6DE] text-xs font-medium text-[#292D2A] hover:bg-[#F7F6F1]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="px-4 py-2 rounded-lg bg-[#24483F] text-white text-xs font-medium hover:bg-[#1B362F]"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
