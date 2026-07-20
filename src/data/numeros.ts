// Contadores animados (seção 02 — Em números).

export interface Numero {
  /** Valor final do contador. */
  value: number;
  /** Prefixo exibido antes do número (ex.: "+"). */
  prefix: string;
  label: string;
}

// PLACEHOLDER — validar com cliente
export const NUMEROS: Numero[] = [
  { value: 15, prefix: '+', label: 'Anos de experiência' },
  { value: 120, prefix: '+', label: 'Empresas atendidas' },
  { value: 200, prefix: '+', label: 'Perícias e cálculos' },
  { value: 4, prefix: '', label: 'Frentes de atuação' },
];

export const NUMEROS_DISCLAIMER = '* valores ilustrativos — a validar com o cliente';
