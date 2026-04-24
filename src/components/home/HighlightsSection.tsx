import { Card } from '../ui/Card';
import { Container } from '../layout/Container';

const highlights = [
  { title: '12 anos de história', desc: 'Transformando vidas através da educação.' },
  { title: '+4.500 alunos formados', desc: 'Histórias de sucesso que nos inspiram.' },
  { title: 'Professores qualificados', desc: 'Excelência no ensino com quem entende.' },
  { title: 'Extensão e concursos', desc: 'Mais oportunidades para seu futuro.' },
];

export function HighlightsSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <Card key={item.title}>
              <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-slate-300">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
