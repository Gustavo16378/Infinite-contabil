import { useEffect } from 'react';

export interface DocumentMeta {
  /** <title> da aba + og:title. */
  title: string;
  /** meta[name=description] + og:description. */
  description: string;
  /** URL canônica (link[rel=canonical]). */
  canonical: string;
  /** og:image (URL absoluta). */
  image: string;
  /** og:type (ex.: 'article'). Default 'article'. */
  type?: string;
}

/**
 * Sobrescreve o <title> e as principais tags de SEO/Open Graph enquanto a página
 * estiver montada, restaurando os valores institucionais (definidos no index.html)
 * ao desmontar ou trocar de artigo. Sem dependências — manipula o <head> direto.
 *
 * A cada execução do efeito capturamos o valor vigente antes de sobrescrever, o
 * que torna o hook seguro sob StrictMode (mount → cleanup → mount) e ao mudar de
 * slug: o cleanup sempre devolve o estado institucional original.
 */
export function useDocumentMeta({
  title,
  description,
  canonical,
  image,
  type = 'article',
}: DocumentMeta): void {
  useEffect(() => {
    const restores: Array<() => void> = [];

    // <title>
    const prevTitle = document.title;
    document.title = title;
    restores.push(() => {
      document.title = prevTitle;
    });

    // Aplica um atributo a uma tag existente (restaurando o valor anterior) ou
    // cria a tag quando ausente (removendo-a no cleanup).
    const applyTag = (
      selector: string,
      attr: string,
      value: string,
      create: () => HTMLElement,
    ): void => {
      const existing = document.head.querySelector<HTMLElement>(selector);
      if (existing) {
        const prev = existing.getAttribute(attr);
        existing.setAttribute(attr, value);
        restores.push(() => {
          if (prev === null) existing.removeAttribute(attr);
          else existing.setAttribute(attr, prev);
        });
        return;
      }
      const el = create();
      el.setAttribute(attr, value);
      document.head.appendChild(el);
      restores.push(() => {
        el.remove();
      });
    };

    const meta = (nameOrProp: 'name' | 'property', key: string): (() => HTMLElement) => {
      return () => {
        const el = document.createElement('meta');
        el.setAttribute(nameOrProp, key);
        return el;
      };
    };

    applyTag('meta[name="description"]', 'content', description, meta('name', 'description'));

    applyTag('link[rel="canonical"]', 'href', canonical, () => {
      const el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      return el;
    });

    applyTag('meta[property="og:title"]', 'content', title, meta('property', 'og:title'));
    applyTag(
      'meta[property="og:description"]',
      'content',
      description,
      meta('property', 'og:description'),
    );
    applyTag('meta[property="og:type"]', 'content', type, meta('property', 'og:type'));
    applyTag('meta[property="og:image"]', 'content', image, meta('property', 'og:image'));

    return () => {
      // Restaura na ordem inversa da aplicação.
      for (let i = restores.length - 1; i >= 0; i -= 1) restores[i]();
    };
  }, [title, description, canonical, image, type]);
}
