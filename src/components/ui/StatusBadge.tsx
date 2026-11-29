import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { STATUS_META } from '@/lib/requestStatus';
import type { RequestStatus } from '@/types';

const icons = {
  clock: Clock,
  check: CheckCircle2,
  alert: AlertCircle,
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  const meta = STATUS_META[status];
  const Icon = icons[meta.icon];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.badgeClass}`}
    >
      <Icon size={16} aria-hidden />
      {meta.label}
    </span>
  );
}
