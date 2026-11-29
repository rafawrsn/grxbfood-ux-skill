import { Info } from 'lucide-react';
import type { ReactNode } from 'react';

export function InfoBanner({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'warning' | 'danger';
  children: ReactNode;
}) {
  const tones = {
    info: 'bg-info-light text-info',
    warning: 'bg-warning-light text-warning',
    danger: 'bg-danger-light text-danger',
  };
  return (
    <div className={`flex items-start gap-2 rounded-md px-3 py-2.5 text-[13px] leading-relaxed ${tones[tone]}`}>
      <Info size={16} className="mt-0.5 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
