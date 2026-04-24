import clsx from 'clsx';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function Select({ label, error, className, children, ...props }: SelectProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-slate-200">
      {label ? <span className="font-medium">{label}</span> : null}
      <select
        className={clsx(
          'w-full rounded-xl border border-white/20 bg-slate-900 px-3 py-2.5 text-white focus:border-ceteq-cyan focus:outline-none',
          error && 'border-red-400',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
