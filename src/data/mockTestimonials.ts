export interface Testimonial {
  id: string;
  nome: string;
  curso: string;
  depoimento: string;
}

export const mockTestimonials: Testimonial[] = [
  {
    id: 't1',
    nome: 'Mariana Silva',
    curso: 'Técnico em Enfermagem',
    depoimento:
      'A CETEQ transformou minha carreira. Professores atenciosos e formação prática que abriu portas para o mercado.',
  },
  {
    id: 't2',
    nome: 'João Ferreira',
    curso: 'Preparatório para Concursos',
    depoimento:
      'A metodologia foi objetiva e focada em resultado. Hoje estou aprovado e muito grato por toda a preparação.',
  },
  {
    id: 't3',
    nome: 'Ana Beatriz Costa',
    curso: 'Pós-Graduação',
    depoimento:
      'Encontrei um ambiente moderno, profissional e com conteúdo atualizado. Foi essencial para meu crescimento profissional.',
  },
];
