import clsx from 'clsx';
import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-slate-200">
      {label ? <span className="font-medium">{label}</span> : null}
      <textarea
        className={clsx(
          'w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-white placeholder:text-slate-400 focus:border-ceteq-cyan focus:outline-none',
          error && 'border-red-400',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
