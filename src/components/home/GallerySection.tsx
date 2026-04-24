import { Link } from 'react-router-dom';
import { mockGallery } from '../../data/mockGallery';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { SectionTitle } from '../ui/SectionTitle';

export function GallerySection() {
  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle title="Conheça nossa estrutura" />
          <Link to="/galeria">
            <Button variant="secondary">Ver galeria completa</Button>
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mockGallery.slice(0, 6).map((item) => (
            <img
              key={item.id}
              src={item.imageUrl}
              alt={item.titulo}
              className="h-56 w-full rounded-2xl border border-white/10 object-cover"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
