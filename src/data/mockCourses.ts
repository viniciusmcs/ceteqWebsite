import type { Course } from '../types/course';

export const mockCourses: Course[] = [
  {
    id: 'curso-tecnico-enfermagem',
    nome: 'Técnico em Enfermagem',
    categoria: 'Curso Técnico',
    descricao:
      'Formação completa para atuar na área da saúde com qualidade, ética e responsabilidade.',
    duracao: 'Consultar',
    modalidade: 'Presencial',
  },
  {
    id: 'pos-graduacao',
    nome: 'Pós-Graduação',
    categoria: 'Pós-Graduação',
    descricao: 'Especialize-se e conquiste novas oportunidades no mercado de trabalho.',
    duracao: 'Consultar',
    modalidade: 'Presencial / Híbrido',
  },
  {
    id: 'cursos-profissionalizantes',
    nome: 'Cursos Profissionalizantes',
    categoria: 'Profissionalizante',
    descricao:
      'Formação prática e direcionada para quem deseja entrar rapidamente no mercado.',
    duracao: 'Variável',
    modalidade: 'Presencial',
  },
  {
    id: 'preparatorio-concursos',
    nome: 'Preparatório para Concursos',
    categoria: 'Concursos',
    descricao: 'Prepare-se com professores qualificados e metodologia focada em aprovação.',
    duracao: 'Variável',
    modalidade: 'Presencial',
  },
  {
    id: 'extensao',
    nome: 'Extensão',
    categoria: 'Extensão',
    descricao:
      'Cursos de curta duração para atualização e desenvolvimento profissional.',
    duracao: 'Curta duração',
    modalidade: 'Presencial',
  },
];
