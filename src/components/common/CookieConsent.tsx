import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !localStorage.getItem('ff_cookie_consent');
  });

  const handleChoice = (choice: 'accepted' | 'essential') => {
    localStorage.setItem('ff_cookie_consent', choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-md bg-[#252A25] text-[#F4F1E9] p-5 rounded-xl border border-[#35483B]/40"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B39A78] mb-1.5">
            Cookie Preferences
          </p>
          <p className="text-xs sm:text-sm text-[#E5DED0]/90 leading-relaxed">
            This demonstration uses local browser storage only to remember your preferences and
            enquiry drafts. No external tracking cookies are active.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => handleChoice('accepted')}
              className="px-4 py-2 text-xs font-medium rounded-full bg-[#35483B] text-[#F4F1E9] hover:bg-[#B39A78] hover:text-[#252A25] transition-colors cursor-pointer min-h-[38px]"
            >
              Accept all
            </button>
            <button
              onClick={() => handleChoice('essential')}
              className="px-4 py-2 text-xs font-medium rounded-full border border-[#E5DED0]/30 text-[#E5DED0] hover:bg-[#E5DED0]/10 transition-colors cursor-pointer min-h-[38px]"
            >
              Essential only
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
