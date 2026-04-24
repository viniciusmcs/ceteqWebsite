import type { Enrollment, EnrollmentStatus } from '../types/enrollment';
import { ENROLLMENTS_UPDATED_EVENT, STORAGE_KEYS } from '../utils/constants';
import { sanitizeInput } from '../utils/sanitize';
import { safeGetItem, safeSetItem } from '../utils/storage';

const sanitizeEnrollment = (data: Enrollment): Enrollment => ({
  ...data,
  nome: sanitizeInput(data.nome, 120),
  cpf: sanitizeInput(data.cpf, 14),
  dataNascimento: sanitizeInput(data.dataNascimento, 10),
  whatsapp: sanitizeInput(data.whatsapp, 20),
  email: sanitizeInput(data.email, 120),
  cursoInteresse: sanitizeInput(data.cursoInteresse, 120),
  turnoPreferencia: sanitizeInput(data.turnoPreferencia, 50),
  cidade: sanitizeInput(data.cidade, 80),
  observacoes: data.observacoes ? sanitizeInput(data.observacoes, 500) : undefined,
  origem: data.origem ? sanitizeInput(data.origem, 60) : undefined,
});

export function getEnrollments(): Enrollment[] {
  const items = safeGetItem<Enrollment[]>(STORAGE_KEYS.ENROLLMENTS) ?? [];
  return items.map(sanitizeEnrollment);
}

function notifyEnrollmentsUpdated(): void {
  window.dispatchEvent(new CustomEvent(ENROLLMENTS_UPDATED_EVENT));
}

export function getEnrollmentById(id: string): Enrollment | undefined {
  return getEnrollments().find((item) => item.id === id);
}

export function createEnrollment(data: Omit<Enrollment, 'id' | 'status' | 'criadoEm'>): Enrollment {
  const enrollment: Enrollment = sanitizeEnrollment({
    ...data,
    id: crypto.randomUUID(),
    status: 'novo',
    criadoEm: new Date().toISOString(),
  });

  const current = getEnrollments();
  safeSetItem(STORAGE_KEYS.ENROLLMENTS, [enrollment, ...current]);
  notifyEnrollmentsUpdated();
  return enrollment;
}

export function updateEnrollmentStatus(id: string, status: EnrollmentStatus): Enrollment[] {
  const updated = getEnrollments().map((item) => (item.id === id ? { ...item, status } : item));
  safeSetItem(STORAGE_KEYS.ENROLLMENTS, updated);
  notifyEnrollmentsUpdated();
  return updated;
}

export function deleteEnrollment(id: string): Enrollment[] {
  const filtered = getEnrollments().filter((item) => item.id !== id);
  safeSetItem(STORAGE_KEYS.ENROLLMENTS, filtered);
  notifyEnrollmentsUpdated();
  return filtered;
}

export function searchEnrollments(query: string): Enrollment[] {
  const term = sanitizeInput(query, 120).toLowerCase();
  if (!term) {
    return getEnrollments();
  }

  return getEnrollments().filter((item) => {
    const fields = [item.nome, item.cpf, item.whatsapp, item.email].join(' ').toLowerCase();
    return fields.includes(term);
  });
}

export function filterEnrollments(filters: {
  query?: string;
  curso?: string;
  status?: EnrollmentStatus | 'todos';
}): Enrollment[] {
  const queryResult = filters.query ? searchEnrollments(filters.query) : getEnrollments();

  return queryResult.filter((item) => {
    const matchesCourse = !filters.curso || filters.curso === 'todos' || item.cursoInteresse === filters.curso;
    const matchesStatus = !filters.status || filters.status === 'todos' || item.status === filters.status;
    return matchesCourse && matchesStatus;
  });
}
