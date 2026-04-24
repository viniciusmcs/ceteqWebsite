import { useEffect, useMemo, useState } from 'react';
import { mockGallery } from '../../data/mockGallery';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';

export function ImageCarouselSection() {
  const slides = useMemo(() => mockGallery.slice(0, 6), []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const goPrev = () => setIndex((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <section className="py-16">
      <Container>
        <SectionTitle
          title="Tour visual da CETEQ"
          subtitle="Carrossel com ambientes e momentos da instituição."
        />

        <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide) => (
              <div key={slide.id} className="min-w-full">
                <img src={slide.imageUrl} alt={slide.titulo} className="h-[420px] w-full object-cover" />
                <div className="border-t border-white/10 bg-slate-950/70 px-6 py-4">
                  <p className="text-sm uppercase tracking-wider text-ceteq-cyan">{slide.categoria}</p>
                  <p className="text-lg font-semibold text-white">{slide.titulo}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-slate-900/70 px-3 py-2 text-white"
            aria-label="Imagem anterior"
          >
            ‹
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-slate-900/70 px-3 py-2 text-white"
            aria-label="Próxima imagem"
          >
            ›
          </button>
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              className={`h-2.5 w-8 rounded-full transition ${
                slideIndex === index ? 'bg-ceteq-cyan' : 'bg-white/30'
              }`}
              onClick={() => setIndex(slideIndex)}
              aria-label={`Ir para slide ${slideIndex + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
