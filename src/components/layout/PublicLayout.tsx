import { type PropsWithChildren, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { RouteSkeleton } from '../ui/RouteSkeleton';
import { Footer } from './Footer';
import { Header } from './Header';

export function PublicLayout({ children }: PropsWithChildren) {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      window.requestAnimationFrame(() => {
        const section = document.getElementById(targetId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  if (children) {
    return (
      <div className="min-h-screen bg-ceteq-deep text-white">
        <Header />
        <main>
          <RouteSkeleton routeKey={routeKey}>{children}</RouteSkeleton>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ceteq-deep text-white">
      <Header />
      <main>
        <RouteSkeleton routeKey={routeKey}>
          <Outlet />
        </RouteSkeleton>
      </main>
      <Footer />
    </div>
  );
}
