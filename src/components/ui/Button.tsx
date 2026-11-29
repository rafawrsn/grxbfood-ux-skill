import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-hover',
  secondary: 'bg-primary-light text-primary-dark hover:bg-[#d5efe4]',
  outline: 'border border-border bg-surface text-text-primary hover:bg-surface-2',
  ghost: 'text-text-secondary hover:bg-surface-2 hover:text-text-primary',
  danger: 'bg-danger text-white hover:bg-[#a82828]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  isLoading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  isLoading = false,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  return (
    <button
      {...rest}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors duration-150 ${
        variantClasses[variant]
      } ${isDisabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
    >
      {isLoading && <Loader2 size={16} className="animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
