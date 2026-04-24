import { useMemo, useState } from 'react';
import { Container } from '../components/layout/Container';
import { Modal } from '../components/ui/Modal';
import { SectionTitle } from '../components/ui/SectionTitle';
import { mockGallery } from '../data/mockGallery';
import type { GalleryItem } from '../types/gallery';

const categories = ['Todos', 'Estrutura', 'Salas de aula', 'Eventos', 'Formaturas', 'Laboratórios'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items = useMemo(
    () =>
      mockGallery.filter((item) =>
        activeCategory === 'Todos' ? true : item.categoria.toLowerCase() === activeCategory.toLowerCase(),
      ),
    [activeCategory],
  );

  return (
    <section className="py-16">
      <Container>
        <SectionTitle
          title="Galeria CETEQ"
          subtitle="Estrutura, salas, laboratórios e eventos que fazem parte da nossa excelência educacional."
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm ${
                activeCategory === category
                  ? 'border-ceteq-cyan bg-ceteq-cyan/20 text-white'
                  : 'border-white/20 text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <button key={item.id} className="group text-left" onClick={() => setSelected(item)}>
              <img
                src={item.imageUrl}
                alt={item.titulo}
                className="h-56 w-full rounded-2xl border border-white/10 object-cover transition group-hover:scale-[1.01]"
              />
              <p className="mt-2 text-sm text-slate-200">{item.titulo}</p>
            </button>
          ))}
        </div>
      </Container>
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.titulo ?? ''}>
        {selected ? (
          <img src={selected.imageUrl} alt={selected.titulo} className="h-auto w-full rounded-xl" />
        ) : null}
      </Modal>
    </section>
  );
}
