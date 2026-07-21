// Método (seção 09) — como a Infinite trabalha, em quatro passos.

export interface MetodoPasso {
  /** Numeral romano do passo (I, II, III, IV). */
  step: string;
  title: string;
  description: string;
}

export const METODO_HEADING = {
  eyebrow: 'Método',
  title: 'Como a Infinite trabalha.',
} as const;

export const METODO: MetodoPasso[] = [
  {
    step: 'I',
    title: 'Diagnóstico',
    description:
      'Leitura completa da operação: regime, tributos, riscos e o que já foi pago a mais.',
  },
  {
    step: 'II',
    title: 'Estruturação',
    description:
      'Enquadramento, societário e processos desenhados para a realidade do negócio.',
  },
  {
    step: 'III',
    title: 'Rotina e conformidade',
    description:
      'Obrigações, folha e prazos sob controle — sem multa, sem surpresa.',
  },
  {
    step: 'IV',
    title: 'Acompanhamento estratégico',
    description:
      'Os números lidos com o empresário, todo mês, para decidir com base neles.',
  },
];
