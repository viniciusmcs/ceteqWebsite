import { mockTestimonials } from '../../data/mockTestimonials';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';

export function TestimonialsSection() {
  return (
    <section className="py-16">
      <Container>
        <SectionTitle centered title="Depoimentos de alunos" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mockTestimonials.map((item) => (
            <Card key={item.id}>
              <p className="text-slate-200">“{item.depoimento}”</p>
              <p className="mt-4 font-semibold text-white">{item.nome}</p>
              <p className="text-sm text-ceteq-cyan">{item.curso}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
