import type { EnrollmentStatus } from '../types/enrollment';
import type { InstitutionSettings } from '../types/settings';

export const STORAGE_KEYS = {
  ENROLLMENTS: 'ceteq_enrollments',
  SESSION: 'ceteq_session',
  SETTINGS: 'ceteq_settings',
} as const;

export const ENROLLMENTS_UPDATED_EVENT = 'ceteq:enrollments:updated';

export const ENROLLMENT_STATUS_LABELS: Record<EnrollmentStatus, string> = {
  novo: 'Novo',
  em_atendimento: 'Em atendimento',
  matriculado: 'Matriculado',
  cancelado: 'Cancelado',
};

export const COURSE_CATEGORIES = [
  'Curso Técnico',
  'Pós-Graduação',
  'Profissionalizante',
  'Concursos',
  'Extensão',
] as const;

export const GALLERY_CATEGORIES = ['Estrutura', 'Salas de aula', 'Eventos', 'Formaturas', 'Laboratórios'] as const;

export const SHIFT_OPTIONS = ['Manhã', 'Tarde', 'Noite', 'Integral'] as const;

export const ORIGIN_OPTIONS = ['Instagram', 'Indicação', 'Google', 'WhatsApp', 'Presencial', 'Outro'] as const;

export const DEFAULT_SETTINGS: InstitutionSettings = {
  nome: 'CETEQ Educacional',
  whatsapp: '(99) 99999-9999',
  instagram: '@ceteqeducacional',
  endereco: 'Timon/MA - Centro',
  email: 'contato@ceteq.com',
};

export const ADMIN_CREDENTIALS = {
  email: 'teste@email.com',
  password: '1234',
};

