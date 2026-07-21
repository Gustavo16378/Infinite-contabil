// O contador (seção 08) — Euripedes Jr.

export interface ContadorStat {
  value: number;
  suffix?: string;
  label: string;
}

export const CONTADOR = {
  eyebrow: 'O contador',
  name: 'Euripedes Jr',
  role: 'CRC TO 2431 · Contador responsável',
  paragraphs: [
    'Contador com mais de quinze anos de rotina fiscal, contábil e pericial no Tocantins. À frente da Infinite, conduz pessoalmente cada carteira — da abertura da empresa ao laudo entregue em juízo — com a convicção de que contabilidade boa é a que chega antes do problema.',
  ],
  quote: 'Número bom é o que sustenta uma decisão.',
  stats: [
    { value: 15, suffix: '+', label: 'Anos de atuação' },
    { value: 120, suffix: '+', label: 'Empresas atendidas' },
    { value: 4, label: 'Frentes de especialização' },
    { value: 200, suffix: '+', label: 'Processos periciados' },
  ] as ContadorStat[],
  // Retrato placeholder duotone — será substituído pela foto oficial.
  image:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop',
  imageAlt: 'Retrato de Euripedes Jr, contador',
  imageCaption: 'Retrato ilustrativo — foto oficial em breve',
} as const;
