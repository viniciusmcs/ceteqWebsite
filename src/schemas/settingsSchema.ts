import { z } from 'zod';
import { isValidBrazilianPhone } from '../utils/validators';

export const settingsSchema = z.object({
  nome: z.string().min(1, 'Nome da instituição é obrigatório.'),
  whatsapp: z.string().refine((value) => isValidBrazilianPhone(value), {
    message: 'WhatsApp inválido.',
  }),
  instagram: z.string(),
  endereco: z.string().min(1, 'Endereço é obrigatório.'),
  email: z.string().email('E-mail inválido.'),
});

export type SettingsFormData = z.infer<typeof settingsSchema>;
