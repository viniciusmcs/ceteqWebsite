import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Inscrições', to: '/admin/inscricoes' },
  { label: 'Configurações', to: '/admin/configuracoes' },
];

export function SidebarAdmin() {
  return (
    <aside className="h-full w-full rounded-2xl border border-white/10 bg-white/5 p-4 lg:w-64">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-ceteq-cyan">Painel CETEQ</p>
      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/admin'}
            className={({ isActive }) =>
              `block rounded-xl px-3 py-2 text-sm transition ${isActive ? 'bg-ceteq-royal text-white' : 'text-slate-200 hover:bg-white/10'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
