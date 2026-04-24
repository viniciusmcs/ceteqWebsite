import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-24 py-16">
      <Container>
        <SectionTitle
          title="Sobre a CETEQ Educacional"
          subtitle="Instituição de ensino em Timon/MA voltada para formação técnica, profissionalizante, extensão e concursos."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-white">Missão</h3>
            <p className="mt-2 text-slate-300">
              Transformar vidas através da educação com ensino prático, humano e orientado ao mercado.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-white">Visão</h3>
            <p className="mt-2 text-slate-300">
              Ser referência regional em educação profissional e inovação acadêmica.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-white">Valores</h3>
            <p className="mt-2 text-slate-300">
              Ética, excelência, tecnologia, compromisso social e foco no sucesso dos alunos.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}

