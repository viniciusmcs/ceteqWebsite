import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';

const steps = ['Escolha o curso', 'Preencha seus dados', 'Envie sua solicitação', 'Aguarde o contato da equipe'];

export function EnrollmentStepsSection() {
  return (
    <section className="py-16">
      <Container>
        <SectionTitle title="Sua matrícula em 4 passos simples" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={step}>
              <p className="mb-2 text-3xl font-bold text-ceteq-cyan">{index + 1}</p>
              <p className="font-semibold text-white">{step}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
