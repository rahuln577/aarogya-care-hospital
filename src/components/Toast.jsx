import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      className="fixed top-24 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;

        return (
          <div
            key={toast.id}
            className={`animate-slide-in-right flex items-start gap-3 p-4 rounded-2xl shadow-elevated border bg-white ${
              isError
                ? 'border-red-200'
                : isInfo
                ? 'border-sky-200'
                : 'border-emerald-200'
            }`}
          >
            <Icon
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                isError
                  ? 'text-red-500'
                  : isInfo
                  ? 'text-sky-500'
                  : 'text-emerald-500'
              }`}
            />
            <div className="flex-1 min-w-0">
              {toast.title && (
                <div className="text-sm font-bold text-navy-900">{toast.title}</div>
              )}
              <div className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {toast.message}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded-lg"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
