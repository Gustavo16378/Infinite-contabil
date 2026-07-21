// CTA final (seção 13 — Contato). Âncora #contato.

export const CTA = {
  eyebrow: 'Vamos começar',
  // Título Fraunces; `titleAccent` é o trecho em itálico (destaque).
  titleBefore: 'Sua empresa merece ',
  titleAccent: 'estrutura',
  titleAfter: '.',
  button: 'Falar no WhatsApp',
  // Mensagem pré-preenchida do WhatsApp (via waLink).
  whatsappMessage:
    'Olá! Vim pelo site da Infinite Contábil e gostaria de atendimento.',
  // Nota de rodapé do CTA — canal alternativo por telefone.
  noteLabel: 'Prefere ligar?',
  phoneDisplay: '+55 63 9966-1444',
  // Imagem de apoio ao fundo (aria-hidden), sob overlay charcoal + âmbar.
  backgroundImage:
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
} as const;
