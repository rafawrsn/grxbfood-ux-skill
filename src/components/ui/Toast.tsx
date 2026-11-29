import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

const config: Record<ToastType, { icon: typeof Info; className: string }> = {
  success: { icon: CheckCircle2, className: 'border-success/30 bg-success-light text-success' },
  error: { icon: AlertCircle, className: 'border-danger/30 bg-danger-light text-danger' },
  info: { icon: Info, className: 'border-info/30 bg-info-light text-info' },
};

interface ToastProps {
  type: ToastType;
  message: string;
  onDismiss?: () => void;
}

export function Toast({ type, message, onDismiss }: ToastProps) {
  const { icon: Icon, className } = config[type];
  return (
    <div
      role="status"
      className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium ${className}`}
    >
      <span className="flex items-start gap-2">
        <Icon size={18} className="mt-px shrink-0" aria-hidden />
        {message}
      </span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="shrink-0 rounded p-0.5 hover:opacity-70"
        >
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
