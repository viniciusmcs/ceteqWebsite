import { z } from 'zod';
import { isAtLeastAge, isFutureDate, isValidBrazilianPhone, isValidCPF } from '../utils/validators';

const nameRegex = /^[A-Za-zÀ-ÿ\s]+$/;

export const enrollmentSchema = z.object({
  nome: z
    .string()
    .min(3, 'Informe o nome completo com no mínimo 3 caracteres.')
    .max(120, 'O nome pode ter no máximo 120 caracteres.')
    .regex(nameRegex, 'Use apenas letras, espaços e acentos.'),
  cpf: z
    .string()
    .refine((value) => /^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(value.replace(/\s/g, '')), {
      message: 'CPF inválido. Use 000.000.000-00 ou apenas números.',
    })
    .refine((value) => isValidCPF(value), { message: 'CPF inválido.' }),
  dataNascimento: z
    .string()
    .min(1, 'Data de nascimento é obrigatória.')
    .refine((value) => !isFutureDate(value), { message: 'A data não pode ser futura.' })
    .refine((value) => isAtLeastAge(value, 12), {
      message: 'É necessário ter pelo menos 12 anos para se matricular.',
    }),
  whatsapp: z.string().refine((value) => isValidBrazilianPhone(value), {
    message: 'WhatsApp inválido. Use formato brasileiro com DDD.',
  }),
  email: z.string().email('Informe um e-mail válido.'),
  cursoInteresse: z.string().min(1, 'Curso de interesse é obrigatório.'),
  turnoPreferencia: z.string().min(1, 'Turno de preferência é obrigatório.'),
  cidade: z
    .string()
    .min(2, 'Cidade deve ter no mínimo 2 caracteres.')
    .max(80, 'Cidade deve ter no máximo 80 caracteres.'),
  observacoes: z.string().max(500, 'Observações podem ter no máximo 500 caracteres.').optional(),
  origem: z.string().optional(),
});

export type EnrollmentFormData = z.infer<typeof enrollmentSchema>;
