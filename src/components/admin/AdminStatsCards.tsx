import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function AdminStatsCards({
  total,
  novo,
  emAtendimento,
  matriculado,
  cancelado,
}: {
  total: number;
  novo: number;
  emAtendimento: number;
  matriculado: number;
  cancelado: number;
}) {
  const stats = [
    { label: 'Total de inscrições', value: total },
    { label: 'Novas inscrições', value: novo },
    { label: 'Em atendimento', value: emAtendimento },
    { label: 'Matriculados', value: matriculado },
    { label: 'Cancelados', value: cancelado },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
            <p className="text-sm text-slate-300">{item.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <Link to="/admin/inscricoes">
        <Button variant="secondary">Ver todas as inscrições</Button>
      </Link>
    </div>
  );
}
