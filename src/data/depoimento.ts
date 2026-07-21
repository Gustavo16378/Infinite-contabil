// Depoimentos (seção 07). Conteúdo real conforme protótipo.

export interface Depoimento {
  quote: string;
  author: string;
  role: string;
}

export const DEPOIMENTOS: Depoimento[] = [
  {
    quote:
      'A Infinite reorganizou o regime tributário da nossa rede e o resultado apareceu no caixa ainda no primeiro trimestre.',
    author: 'Rodrigo M.',
    role: 'Sócio de rede varejista · Palmas',
  },
  {
    quote:
      'Sair da pessoa física para a PJ com equiparação hospitalar mudou o patamar da clínica. Condução impecável.',
    author: 'Dra. Camila R.',
    role: 'Clínica de diagnóstico por imagem',
  },
  {
    quote:
      'Do ITR ao LCDPR, é a primeira vez que sinto a fazenda tratada como empresa.',
    author: 'João P.',
    role: 'Produtor rural · Região de Palmas',
  },
];

export const DEPOIMENTOS_HEADING = {
  eyebrow: 'Depoimentos',
  title: 'O que dizem',
  titleAccent: 'clientes',
} as const;
