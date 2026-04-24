import { useMemo, useState } from 'react';
import { EnrollmentDetailsModal } from '../components/admin/EnrollmentDetailsModal';
import { EnrollmentsTable } from '../components/admin/EnrollmentsTable';
import { EmptyState } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { useEnrollments } from '../hooks/useEnrollments';
import type { Enrollment } from '../types/enrollment';
import { mockCourses } from '../data/mockCourses';

export default function AdminEnrollments() {
  const { filters, setFilters, enrollments, changeStatus, removeEnrollment } = useEnrollments();
  const [selected, setSelected] = useState<Enrollment | null>(null);

  const courses = useMemo(() => Array.from(new Set(mockCourses.map((course) => course.nome))), []);

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold">Inscrições</h2>

      <div className="grid gap-3 md:grid-cols-3">
        <Input
          label="Buscar por nome, CPF, WhatsApp ou e-mail"
          value={filters.query}
          onChange={(event) => setFilters((prev) => ({ ...prev, query: event.target.value }))}
        />
        <Select
          label="Filtrar por curso"
          value={filters.curso}
          onChange={(event) => setFilters((prev) => ({ ...prev, curso: event.target.value }))}
        >
          <option value="todos">Todos</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </Select>
        <Select
          label="Filtrar por status"
          value={filters.status}
          onChange={(event) =>
            setFilters((prev) => ({ ...prev, status: event.target.value as typeof filters.status }))
          }
        >
          <option value="todos">Todos</option>
          <option value="novo">Novo</option>
          <option value="em_atendimento">Em atendimento</option>
          <option value="matriculado">Matriculado</option>
          <option value="cancelado">Cancelado</option>
        </Select>
      </div>

      {enrollments.length ? (
        <EnrollmentsTable
          items={enrollments}
          onView={setSelected}
          onDelete={removeEnrollment}
          onStatusChange={changeStatus}
        />
      ) : (
        <EmptyState title="Nenhuma inscrição encontrada" description="Ajuste os filtros para continuar." />
      )}

      <EnrollmentDetailsModal enrollment={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
