// FAQ (seção FAQ) — accordion acessível. Conteúdo v2 (protótipo).

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_HEADING = {
  eyebrow: 'FAQ',
  title: 'Perguntas frequentes.',
  helper: 'Não encontrou a sua dúvida? A resposta está a uma mensagem de distância.',
  cta: 'Perguntar no WhatsApp →',
} as const;

export const FAQ: FaqItem[] = [
  {
    question: 'Como funcionam os honorários?',
    answer:
      'Variam com o regime tributário, o volume de notas e a existência de folha de pagamento. Depois de um diagnóstico inicial — sem custo — você recebe uma proposta fechada, sem surpresa no boleto.',
  },
  {
    question: 'Trocar de contador dá trabalho?',
    answer:
      'Para você, quase nenhum. Com uma procuração, assumimos a comunicação com o escritório anterior, a transferência de arquivos e certificados, e você acompanha tudo pelo WhatsApp.',
  },
  {
    question: 'Vocês atendem fora de Palmas?',
    answer:
      'Sim. O atendimento é digital de ponta a ponta quando você preferir, para todo o Tocantins e demais estados — com a mesma rotina de prazos, relatórios e reuniões.',
  },
  {
    question: 'Quais documentos preciso para começar?',
    answer:
      'Documentos dos sócios, contrato social (se a empresa já existir), últimas guias e declarações. Enviamos um checklist objetivo no primeiro contato.',
  },
  {
    question: 'Como funciona a perícia contábil?',
    answer:
      'Atuamos como perito ou assistente técnico: análise dos autos, cálculos trabalhistas e cíveis, laudos e pareceres — com os prazos processuais acompanhados de perto.',
  },
  {
    question: 'Em quanto tempo abro minha empresa?',
    answer:
      'Em Palmas, o processo completo — viabilidade, registro e alvarás — costuma sair em poucos dias úteis, a depender dos órgãos envolvidos. Conduzimos todas as etapas.',
  },
];
