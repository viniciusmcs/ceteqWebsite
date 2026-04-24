import type { PropsWithChildren } from 'react';
import clsx from 'clsx';

interface ButtonProps extends PropsWithChildren {
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const variantMap = {
  primary: 'bg-gradient-to-r from-ceteq-royal to-ceteq-cyan text-white hover:brightness-110',
  secondary: 'border border-ceteq-cyan/50 text-ceteq-cyan hover:bg-ceteq-cyan/10',
  ghost: 'text-slate-200 hover:bg-white/10',
  danger: 'bg-red-500 text-white hover:bg-red-600',
};

export function Button({
  type = 'button',
  variant = 'primary',
  className,
  children,
  onClick,
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        'inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60',
        variantMap[variant],
        className,
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
