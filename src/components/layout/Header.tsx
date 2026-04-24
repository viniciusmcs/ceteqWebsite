import { type MouseEvent, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Container } from './Container';

const menu = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/#sobre' },
  { label: 'Cursos', to: '/cursos' },
  { label: 'Extensão', to: '/cursos?categoria=Extensão' },
  { label: 'Concursos', to: '/cursos?categoria=Concursos' },
  { label: 'Galeria', to: '/galeria' },
  { label: 'Matrículas', to: '/matricula' },
  { label: 'Contato', to: '/#contato' },
];

function splitToPath(to: string) {
  const [path, search = ''] = to.split('?');
  return {
    path,
    search,
  };
}

function hasSameQuery(expectedSearch: string, currentSearch: string): boolean {
  const expectedParams = new URLSearchParams(expectedSearch);
  const currentParams = new URLSearchParams(currentSearch);

  if (expectedParams.toString() === '' && currentParams.toString() === '') {
    return true;
  }

  for (const [key, value] of expectedParams.entries()) {
    if (currentParams.get(key) !== value) {
      return false;
    }
  }

  return true;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isItemActive = (to: string): boolean => {
    if (to.includes('#')) {
      const [path, hash] = to.split('#');
      return location.pathname === (path || '/') && location.hash === `#${hash}`;
    }

    const parsed = splitToPath(to);

    if (parsed.search) {
      return location.pathname === parsed.path && hasSameQuery(parsed.search, location.search);
    }

    return location.pathname === parsed.path && !location.search;
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ceteq-deep/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="text-xl font-bold text-white" onClick={handleLogoClick}>
            CETEQ <span className="text-ceteq-cyan">Educacional</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {menu.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`text-sm transition ${
                  isItemActive(item.to) ? 'text-ceteq-cyan' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link to="/matricula">
              <Button>Inscreva-se</Button>
            </Link>
          </div>

          <button className="text-white lg:hidden" onClick={() => setOpen((value) => !value)}>
            Menu
          </button>
        </div>
        {open ? (
          <nav className="mb-4 grid gap-3 rounded-xl border border-white/10 bg-ceteq-navy/70 p-4 lg:hidden">
            {menu.map((item) => (
              <Link key={item.label} to={item.to} className="text-sm text-slate-100" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/matricula" onClick={() => setOpen(false)}>
              <Button className="w-full">Inscreva-se</Button>
            </Link>
          </nav>
        ) : null}
      </Container>
    </header>
  );
}

