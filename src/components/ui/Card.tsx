import type { PropsWithChildren } from 'react';
import clsx from 'clsx';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export function Card({ className, children }: CardProps) {
  return (
    <article
      className={clsx(
        'rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5 shadow-soft backdrop-blur',
        className,
      )}
    >
      {children}
    </article>
  );
}
