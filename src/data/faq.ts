// FAQ (seção 08) — accordion acessível.

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_HEADING = {
  eyebrow: 'Perguntas frequentes',
  title: 'O que todo cliente pergunta',
  helper: 'Não encontrou a sua dúvida? A resposta está a uma mensagem de distância.',
  cta: 'Perguntar no WhatsApp →',
} as const;

export const FAQ: FaqItem[] = [
  {
    question: 'Quanto custa o honorário mensal?',
    // Resposta neutra: sem valores; depende do porte/regime, convite ao diagnóstico.
    answer:
      'Depende do porte, do regime tributário e do volume de movimentação. Após um diagnóstico inicial, apresentamos uma proposta fechada — sem surpresa no boleto.',
  },
  {
    question: 'Atendem produtor rural?',
    answer:
      'Sim — pessoa física e jurídica: ITR, LCDPR, folha rural e o enquadramento correto para a sua operação.',
  },
  {
    question: 'Fazem perícia para processos judiciais?',
    answer:
      'Sim. Atuamos como perito do juízo e como assistente técnico das partes, com laudos e cálculos fundamentados.',
  },
  {
    question: 'Como funciona a troca de contador?',
    answer:
      'Mais simples do que parece: cuidamos da comunicação com o escritório anterior e da migração completa dos documentos. A sua rotina não para.',
  },
  {
    question: 'Atendem fora de Palmas?',
    answer:
      'Sim. Presencial em Palmas–TO e remoto para todo o Brasil — com a mesma rotina, os mesmos prazos e o mesmo contador.',
  },
];
