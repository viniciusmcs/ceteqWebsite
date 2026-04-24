import { Link } from 'react-router-dom';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-12">
      <Container>
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-white">CETEQ Educacional</h3>
            <p className="mt-2 text-sm text-slate-300">Transformando vidas através da educação.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Links rápidos</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/cursos">Cursos</Link></li>
              <li><Link to="/galeria">Galeria</Link></li>
              <li><Link to="/matricula">Matrículas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Cursos</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>Técnico em Enfermagem</li>
              <li>Pós-Graduação</li>
              <li>Cursos Profissionalizantes</li>
              <li>Preparatório para Concursos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>WhatsApp: (99) 99999-9999</li>
              <li>Instagram: @ceteqeducacional</li>
              <li>E-mail: contato@ceteq.com</li>
              <li>Timon/MA</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} CETEQ Educacional. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
