import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Container } from '../layout/Container';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero py-20">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:40px_40px]" />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Transformando vidas através da <span className="text-ceteq-cyan">educação.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-200">
              Cursos profissionalizantes, extensão, concursos e formação de qualidade para o seu futuro.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/matricula"><Button>Faça sua matrícula</Button></Link>
              <Link to="/cursos"><Button variant="secondary">Conheça os cursos</Button></Link>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-ceteq-royal/40 to-ceteq-deep p-3 shadow-glow">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80"
                alt="Alunos CETEQ"
                className="h-[420px] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/20 bg-ceteq-navy/80 p-4 text-sm">
              Ensino moderno e foco em resultados
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
