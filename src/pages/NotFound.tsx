import { Link } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-ceteq-cyan">Erro 404</p>
          <h1 className="mt-2 text-4xl font-bold">Página não encontrada</h1>
          <p className="mt-3 text-slate-300">A rota solicitada não existe ou foi movida.</p>
          <Link to="/" className="mt-6 inline-block">
            <Button>Voltar para o início</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
