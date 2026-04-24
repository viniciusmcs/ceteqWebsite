import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';
import { RouteSkeleton } from '../ui/RouteSkeleton';
import { Container } from './Container';
import { SidebarAdmin } from './SidebarAdmin';

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Container>
        <div className="py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-ceteq-cyan">Ambiente administrativo</p>
              <h1 className="text-xl font-semibold">Bem-vindo, {user?.name ?? 'Administrador'}</h1>
            </div>
            <Button variant="secondary" onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? 'Saindo...' : 'Sair'}
            </Button>
          </div>
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            <SidebarAdmin />
            <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <RouteSkeleton routeKey={`${location.pathname}${location.search}`} variant="admin">
                <Outlet />
              </RouteSkeleton>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
