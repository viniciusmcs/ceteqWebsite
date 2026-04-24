import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Button } from '../components/ui/Button';
import { mockCourses } from '../data/mockCourses';
import { COURSE_CATEGORIES } from '../utils/constants';

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('categoria') || 'todos';

  const courses = useMemo(
    () => mockCourses.filter((item) => category === 'todos' || item.categoria === category),
    [category],
  );

  const handleCategory = (value: string) => {
    if (value === 'todos') {
      setSearchParams({});
      return;
    }
    setSearchParams({ categoria: value });
  };

  return (
    <section className="py-16">
      <Container>
        <SectionTitle
          title="Cursos CETEQ"
          subtitle="Escolha a formação ideal para o seu momento profissional."
        />
        <div className="mt-6 max-w-xs">
          <Select label="Filtrar por categoria" value={category} onChange={(e) => handleCategory(e.target.value)}>
            <option value="todos">Todas as categorias</option>
            {COURSE_CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.id} className="flex h-full flex-col">
              <p className="text-xs uppercase tracking-wider text-ceteq-cyan">{course.categoria}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{course.nome}</h3>
              <p className="mt-3 flex-1 text-slate-300">{course.descricao}</p>
              <p className="mt-4 text-sm text-slate-200">Duração: {course.duracao}</p>
              <p className="text-sm text-slate-200">Modalidade: {course.modalidade}</p>
              <Link to={`/matricula?curso=${encodeURIComponent(course.nome)}`} className="mt-4">
                <Button className="w-full">Matricule-se</Button>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
