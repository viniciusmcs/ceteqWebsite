import clsx from 'clsx';
import type { EnrollmentStatus } from '../../types/enrollment';

const statusColorMap: Record<EnrollmentStatus, string> = {
  novo: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
  em_atendimento: 'bg-yellow-500/20 text-yellow-100 border-yellow-400/40',
  matriculado: 'bg-emerald-500/20 text-emerald-100 border-emerald-400/40',
  cancelado: 'bg-red-500/20 text-red-100 border-red-400/40',
};

interface BadgeProps {
  label: string;
  status?: EnrollmentStatus;
}

export function Badge({ label, status = 'novo' }: BadgeProps) {
  return (
    <span className={clsx('rounded-full border px-2.5 py-1 text-xs font-semibold', statusColorMap[status])}>
      {label}
    </span>
  );
}
