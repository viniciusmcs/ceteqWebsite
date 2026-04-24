export type EnrollmentStatus = 'novo' | 'em_atendimento' | 'matriculado' | 'cancelado';

export interface Enrollment {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  whatsapp: string;
  email: string;
  cursoInteresse: string;
  turnoPreferencia: string;
  cidade: string;
  observacoes?: string;
  origem?: string;
  status: EnrollmentStatus;
  criadoEm: string;
}
