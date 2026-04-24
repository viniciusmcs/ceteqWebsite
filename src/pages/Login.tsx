import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormData } from '../schemas/loginSchema';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage('');
    await new Promise((resolve) => window.setTimeout(resolve, 700));

    const ok = login(data.email, data.senha);
    if (!ok) {
      setErrorMessage('Credenciais inválidas. Verifique e tente novamente.');
      return;
    }

    navigate('/admin');
  };

  return (
    <section className="py-20">
      <Container>
        <Card className="mx-auto max-w-md">
          <h1 className="text-3xl font-bold text-white">Login administrativo</h1>
          <p className="mt-2 text-sm text-slate-300">Acesso exclusivo para equipe CETEQ.</p>

          {errorMessage ? (
            <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {errorMessage}
            </p>
          ) : null}

          <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <Input label="E-mail" type="email" error={errors.email?.message} {...register('email')} />
            <Input label="Senha" type="password" error={errors.senha?.message} {...register('senha')} />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </Card>
      </Container>
    </section>
  );
}
