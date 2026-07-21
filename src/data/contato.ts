// Ponto único de verdade para todos os canais de contato e localização.
// Componentes NUNCA hardcodam esses valores — sempre importam daqui.

// Número do WhatsApp centralizado (E.164 sem símbolos).
export const WHATSAPP_NUMBER = '556399661444';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// Link de WhatsApp com mensagem pré-preenchida — para CTAs por frente/seção/artigo.
// Deriva do número base; não altera WHATSAPP_NUMBER/URL (fonte única intocável).
export function waLink(text: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export const INSTAGRAM_HANDLE = '@infinitecontabilto';
export const INSTAGRAM_URL = 'https://www.instagram.com/infinitecontabilto';

// TODO: validar endereço completo com o cliente (rua, número, bairro, CEP).
// Placeholder mantém o site publicável antes da confirmação.
export const ADDRESS = {
  line1: 'Palmas — Tocantins',
  line2: 'Endereço completo a confirmar',
  city: 'Palmas',
  state: 'TO',
  country: 'Brasil',
} as const;

export const HOURS = [
  { label: 'Segunda a sexta', value: '08h — 18h' },
  { label: 'Sábado, domingo e feriados', value: 'Fechado' },
] as const;

// Nome oficial do escritório no Google Maps (pin verificado).
export const MAPS_PLACE = 'Infinite Contabil - Palmas';

// Embed oficial do Google Maps (iframe) — pin verificado do escritório.
export const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.0935329792655!2d-48.3293292!3d-10.173052499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x26e30d1e495c0229%3A0xd231e916e137406a!2sInfinite%20Contabil%20-%20Palmas!5e0!3m2!1spt-BR!2sbr!4v1784517106869!5m2!1spt-BR!2sbr';

// Link "Como chegar" — rota até o escritório no Google Maps.
export const MAPS_ROUTE_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  MAPS_PLACE,
)}`;
