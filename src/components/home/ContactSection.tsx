import { Link } from 'react-router-dom';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { SectionTitle } from '../ui/SectionTitle';

export function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-24 py-16">
      <Container>
        <div className="rounded-3xl border border-ceteq-cyan/30 bg-gradient-to-r from-ceteq-royal/30 to-ceteq-cyan/10 p-8">
          <SectionTitle
            title="Fale com a CETEQ"
            subtitle="WhatsApp, Instagram e equipe acadêmica prontas para te atender."
          />
          <div className="mt-6 grid gap-3 text-slate-100 md:grid-cols-2">
            <p>WhatsApp: (99) 99999-9999</p>
            <p>Instagram: @ceteqeducacional</p>
            <p>E-mail: contato@ceteq.com</p>
            <p>Endereço: Timon/MA</p>
          </div>
          <Link to="/matricula" className="mt-6 inline-block">
            <Button>Faça sua matrícula</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

