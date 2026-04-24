import type { EnrollmentStatus } from '../../types/enrollment';

interface StatusSelectProps {
  value: EnrollmentStatus;
  onChange: (status: EnrollmentStatus) => void;
}

export function StatusSelect({ value, onChange }: StatusSelectProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as EnrollmentStatus)}
      className="rounded-lg border border-white/20 bg-slate-900 px-2 py-1 text-xs text-white"
    >
      <option value="novo">Novo</option>
      <option value="em_atendimento">Em atendimento</option>
      <option value="matriculado">Matriculado</option>
      <option value="cancelado">Cancelado</option>
    </select>
  );
}
