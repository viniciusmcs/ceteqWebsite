import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AdminStatsCards } from '../components/admin/AdminStatsCards';
import { EmptyState } from '../components/ui/EmptyState';
import { useEnrollments } from '../hooks/useEnrollments';
import { formatDateTime } from '../utils/formatters';

export default function AdminDashboard() {
  const { allEnrollments } = useEnrollments();

  const stats = useMemo(() => {
    const base = {
      total: allEnrollments.length,
      novo: 0,
      emAtendimento: 0,
      matriculado: 0,
      cancelado: 0,
    };

    allEnrollments.forEach((item) => {
      if (item.status === 'novo') base.novo += 1;
      if (item.status === 'em_atendimento') base.emAtendimento += 1;
      if (item.status === 'matriculado') base.matriculado += 1;
      if (item.status === 'cancelado') base.cancelado += 1;
    });

    return base;
  }, [allEnrollments]);

  const latest = allEnrollments.slice(0, 5);

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Dashboard administrativo</h2>
      <AdminStatsCards
        total={stats.total}
        novo={stats.novo}
        emAtendimento={stats.emAtendimento}
        matriculado={stats.matriculado}
        cancelado={stats.cancelado}
      />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Últimas 5 inscrições</h3>
          <Link to="/admin/inscricoes" className="text-sm text-ceteq-cyan">
            Ver todas
          </Link>
        </div>
        {latest.length ? (
          <div className="space-y-2">
            {latest.map((item) => (
              <div key={item.id} className="rounded-xl border border-white/10 bg-slate-900/40 p-4">
                <p className="font-medium">{item.nome}</p>
                <p className="text-sm text-slate-300">{item.cursoInteresse}</p>
                <p className="text-xs text-slate-400">{formatDateTime(item.criadoEm)}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="Sem inscrições" description="Nenhuma solicitação foi registrada ainda." />
        )}
      </div>
    </div>
  );
}
