import React from 'react';
import { useDemo } from '../../context/DemoContext';

export const Toast: React.FC = () => {
  const { toast } = useDemo();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[80] max-w-sm bg-woodland text-porcelain px-5 py-3.5 border border-bronze/40 shadow-lg text-xs tracking-wide animate-fade-up"
    >
      {toast}
    </div>
  );
};
