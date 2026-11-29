import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

export function PageHeader({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary"
        >
          <ChevronLeft size={20} aria-hidden />
        </button>
      )}
      <h1 className="text-2xl font-bold leading-tight text-text-primary sm:text-[28px]">{title}</h1>
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[960px] px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      {children}
    </div>
  );
}
