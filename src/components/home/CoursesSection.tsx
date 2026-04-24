import { Link } from 'react-router-dom';
import { mockCourses } from '../../data/mockCourses';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionTitle } from '../ui/SectionTitle';

export function CoursesSection() {
  return (
    <section className="py-16">
      <Container>
        <SectionTitle centered title="Nossos Cursos em Destaque" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {mockCourses.slice(0, 4).map((course) => (
            <Card key={course.id} className="flex h-full flex-col">
              <p className="text-xs uppercase tracking-wider text-ceteq-cyan">{course.categoria}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{course.nome}</h3>
              <p className="mt-3 flex-1 text-sm text-slate-300">{course.descricao}</p>
              <p className="mt-3 text-sm text-slate-200">Modalidade: {course.modalidade}</p>
              <p className="text-sm text-slate-200">Duração: {course.duracao}</p>
              <div className="mt-4 flex gap-2">
                <Link to="/cursos">
                  <Button variant="secondary" className="w-full">
                    Saiba mais
                  </Button>
                </Link>
                <Link to={`/matricula?curso=${encodeURIComponent(course.nome)}`}>
                  <Button className="w-full">Matricule-se</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
