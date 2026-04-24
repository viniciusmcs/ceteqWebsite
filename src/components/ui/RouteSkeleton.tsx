import { useEffect, useState, type PropsWithChildren } from 'react';

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-xl bg-white/10 ${className}`} />;
}

interface RouteSkeletonProps extends PropsWithChildren {
  routeKey: string;
  variant?: 'public' | 'admin';
}

export function RouteSkeleton({ routeKey, variant = 'public', children }: RouteSkeletonProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 420);
    return () => window.clearTimeout(timer);
  }, [routeKey]);

  if (ready) {
    return <>{children}</>;
  }

  return (
    <div className="space-y-4">
      <SkeletonBlock className="h-10 w-2/3" />
      <SkeletonBlock className="h-6 w-full" />
      <SkeletonBlock className="h-6 w-4/5" />
      <div className={variant === 'admin' ? 'grid gap-4 md:grid-cols-2' : 'grid gap-4 md:grid-cols-3'}>
        <SkeletonBlock className="h-48 w-full" />
        <SkeletonBlock className="h-48 w-full" />
        <SkeletonBlock className="h-48 w-full" />
      </div>
    </div>
  );
}
