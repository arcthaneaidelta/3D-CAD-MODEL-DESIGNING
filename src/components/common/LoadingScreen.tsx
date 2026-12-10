import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 300);
    }, 1150);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F6F1] px-6"
          aria-label="Loading EUROBRIDGE"
        >
          <div className="flex flex-col items-center text-center max-w-sm w-full">
            <Logo variant="dark" className="mb-4 scale-110" />
            <p className="text-sm text-[#747A74] tracking-wide mb-6">
              Connecting people with opportunities.
            </p>
            <div className="w-48 h-6 flex items-center justify-center">
              <svg
                width="192"
                height="24"
                viewBox="0 0 192 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="8"
                  y1="18"
                  x2="184"
                  y2="18"
                  stroke="#E8E6DE"
                  strokeWidth="1.5"
                />
                <motion.path
                  d="M8 18C48 4 144 4 184 18"
                  stroke="#24483F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
                <circle cx="8" cy="18" r="2.5" fill="#B87962" />
                <circle cx="184" cy="18" r="2.5" fill="#24483F" />
              </svg>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
