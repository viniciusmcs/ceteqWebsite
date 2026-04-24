import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Textarea } from '../components/ui/Textarea';
import { mockCourses } from '../data/mockCourses';
import { enrollmentSchema, type EnrollmentFormData } from '../schemas/enrollmentSchema';
import { createEnrollment } from '../services/enrollmentService';
import { ORIGIN_OPTIONS, SHIFT_OPTIONS } from '../utils/constants';
import { formatCPF, formatWhatsapp } from '../utils/formatters';
import { sanitizeObject } from '../utils/sanitize';
import { getMaxBirthDate } from '../utils/validators';

export default function Enrollment() {
  const [successMessage, setSuccessMessage] = useState('');
  const [searchParams] = useSearchParams();
  const maxBirthDate = getMaxBirthDate(12);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnrollmentFormData>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: {
      nome: '',
      cpf: '',
      dataNascimento: '',
      whatsapp: '',
      email: '',
      cursoInteresse: '',
      turnoPreferencia: '',
      cidade: '',
      observacoes: '',
      origem: '',
    },
  });

  useEffect(() => {
    const courseFromUrl = searchParams.get('curso');
    if (!courseFromUrl) {
      return;
    }

    const isKnownCourse = mockCourses.some((course) => course.nome === courseFromUrl);
    if (isKnownCourse) {
      setValue('cursoInteresse', courseFromUrl, { shouldValidate: true });
    }
  }, [searchParams, setValue]);

  const cpfValue = useWatch({ control, name: 'cpf' }) ?? '';
  const whatsappValue = useWatch({ control, name: 'whatsapp' }) ?? '';
  const observacoesValue = useWatch({ control, name: 'observacoes' }) ?? '';

  const onSubmit = (data: EnrollmentFormData) => {
    const sanitized = sanitizeObject(data);
    createEnrollment({
      nome: sanitized.nome,
      cpf: sanitized.cpf,
      dataNascimento: sanitized.dataNascimento,
      whatsapp: sanitized.whatsapp,
      email: sanitized.email,
      cursoInteresse: sanitized.cursoInteresse,
      turnoPreferencia: sanitized.turnoPreferencia,
      cidade: sanitized.cidade,
      observacoes: sanitized.observacoes,
      origem: sanitized.origem,
    });

    const prefilledCourse = searchParams.get('curso') ?? '';

    setSuccessMessage('Solicitação enviada com sucesso. Nossa equipe entrará em contato.');
    reset({
      nome: '',
      cpf: '',
      dataNascimento: '',
      whatsapp: '',
      email: '',
      cursoInteresse: prefilledCourse,
      turnoPreferencia: '',
      cidade: '',
      observacoes: '',
      origem: '',
    });
  };

  return (
    <section className="py-16">
      <Container>
        <Card className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-white">Faça sua matrícula</h1>
          <p className="mt-2 text-slate-300">
            Preencha seus dados para iniciar sua jornada na CETEQ Educacional.
          </p>

          {successMessage ? (
            <div className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-emerald-200">
              {successMessage}
            </div>
          ) : null}

          <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
            <Input label="Nome completo" maxLength={120} error={errors.nome?.message} {...register('nome')} />
            <div>
              <Input
                label="CPF"
                maxLength={14}
                inputMode="numeric"
                placeholder="000.000.000-00"
                error={errors.cpf?.message}
                {...register('cpf', {
                  onChange: (event) => {
                    event.target.value = formatCPF(event.target.value);
                  },
                })}
              />
              <p className="mt-1 text-right text-xs text-slate-400">{cpfValue.length}/14</p>
            </div>
            <Input
              label="Data de nascimento"
              type="date"
              max={maxBirthDate}
              error={errors.dataNascimento?.message}
              {...register('dataNascimento')}
            />
            <div>
              <Input
                label="WhatsApp"
                maxLength={15}
                inputMode="tel"
                placeholder="(00) 00000-0000"
                error={errors.whatsapp?.message}
                {...register('whatsapp', {
                  onChange: (event) => {
                    event.target.value = formatWhatsapp(event.target.value);
                  },
                })}
              />
              <p className="mt-1 text-right text-xs text-slate-400">{whatsappValue.length}/15</p>
            </div>
            <Input label="E-mail" type="email" maxLength={120} error={errors.email?.message} {...register('email')} />
            <Select label="Curso de interesse" error={errors.cursoInteresse?.message} {...register('cursoInteresse')}>
              <option value="">Selecione...</option>
              {mockCourses.map((course) => (
                <option key={course.id} value={course.nome}>
                  {course.nome}
                </option>
              ))}
            </Select>
            <Select
              label="Turno de preferência"
              error={errors.turnoPreferencia?.message}
              {...register('turnoPreferencia')}
            >
              <option value="">Selecione...</option>
              {SHIFT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <Input label="Cidade" maxLength={80} error={errors.cidade?.message} {...register('cidade')} />
            <Select label="Como conheceu a instituição" error={errors.origem?.message} {...register('origem')}>
              <option value="">Selecione...</option>
              {ORIGIN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <div className="md:col-span-2">
              <Textarea
                rows={4}
                maxLength={500}
                label="Observações"
                error={errors.observacoes?.message}
                {...register('observacoes')}
              />
              <p className="mt-1 text-right text-xs text-slate-400">{observacoesValue.length}/500</p>
            </div>

            <div className="md:col-span-2">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Enviar solicitação
              </Button>
            </div>
          </form>
        </Card>
      </Container>
    </section>
  );
}

