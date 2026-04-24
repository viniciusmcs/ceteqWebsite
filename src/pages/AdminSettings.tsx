import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { settingsSchema, type SettingsFormData } from '../schemas/settingsSchema';
import { useSettings } from '../hooks/useSettings';
import { useState } from 'react';

export default function AdminSettings() {
  const { settings, saveSettings } = useSettings();
  const [success, setSuccess] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    values: settings,
  });

  const onSubmit = (data: SettingsFormData) => {
    saveSettings(data);
    setSuccess('Configurações atualizadas com sucesso.');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold">Configurações institucionais</h2>
      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Nome da instituição" error={errors.nome?.message} {...register('nome')} />
        <Input label="WhatsApp" error={errors.whatsapp?.message} {...register('whatsapp')} />
        <Input label="Instagram" error={errors.instagram?.message} {...register('instagram')} />
        <Input label="E-mail" error={errors.email?.message} {...register('email')} />
        <div className="md:col-span-2">
          <Input label="Endereço" error={errors.endereco?.message} {...register('endereco')} />
        </div>
        <div className="md:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            Salvar configurações
          </Button>
        </div>
      </form>
      {success ? <p className="mt-4 text-sm text-emerald-300">{success}</p> : null}
    </div>
  );
}
