import { ENROLLMENT_STATUS_LABELS } from '../../utils/constants';
import { formatDateTime } from '../../utils/formatters';
import type { Enrollment, EnrollmentStatus } from '../../types/enrollment';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { StatusSelect } from './StatusSelect';

interface EnrollmentsTableProps {
  items: Enrollment[];
  onView: (item: Enrollment) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: EnrollmentStatus) => void;
}

const toWhatsappLink = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/55${digits}`;
};

export function EnrollmentsTable({ items, onView, onDelete, onStatusChange }: EnrollmentsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="min-w-full text-left text-sm text-slate-100">
        <thead className="bg-white/10 text-xs uppercase tracking-wider text-slate-200">
          <tr>
            <th className="px-3 py-3">Nome</th>
            <th className="px-3 py-3">CPF</th>
            <th className="px-3 py-3">WhatsApp</th>
            <th className="px-3 py-3">E-mail</th>
            <th className="px-3 py-3">Curso</th>
            <th className="px-3 py-3">Turno</th>
            <th className="px-3 py-3">Cidade</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3">Inscrição</th>
            <th className="px-3 py-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-t border-white/10">
              <td className="px-3 py-3">{item.nome}</td>
              <td className="px-3 py-3">{item.cpf}</td>
              <td className="px-3 py-3">{item.whatsapp}</td>
              <td className="px-3 py-3">{item.email}</td>
              <td className="px-3 py-3">{item.cursoInteresse}</td>
              <td className="px-3 py-3">{item.turnoPreferencia}</td>
              <td className="px-3 py-3">{item.cidade}</td>
              <td className="px-3 py-3">
                <Badge status={item.status} label={ENROLLMENT_STATUS_LABELS[item.status]} />
                <div className="mt-2">
                  <StatusSelect value={item.status} onChange={(status) => onStatusChange(item.id, status)} />
                </div>
              </td>
              <td className="px-3 py-3">{formatDateTime(item.criadoEm)}</td>
              <td className="px-3 py-3">
                <div className="flex flex-col gap-2">
                  <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => onView(item)}>
                    Detalhes
                  </Button>
                  <a
                    href={toWhatsappLink(item.whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-emerald-400/50 px-3 py-1 text-center text-xs text-emerald-200"
                  >
                    WhatsApp
                  </a>
                  <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => onDelete(item.id)}>
                    Excluir
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
