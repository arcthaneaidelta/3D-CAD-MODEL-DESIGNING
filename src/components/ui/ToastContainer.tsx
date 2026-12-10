import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useStride } from '../../context/StrideContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStride();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'warning'
            ? AlertTriangle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;
        const iconColor =
          toast.type === 'warning'
            ? 'text-[#B8863B]'
            : toast.type === 'info'
            ? 'text-[#858982]'
            : 'text-[#4E7A5B]';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-white border border-[#E7E6E0] rounded-xl shadow-lg px-4 py-3 flex items-start gap-3 animate-fade-in-up"
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#292D2B]">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[#858982] mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#858982] hover:text-[#292D2B] p-1 rounded-lg transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
