import raw from '@/data/articles.json';

export type Block =
  | { type: 'h'; level: number; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; rows: string[][] };

export type Faq = { q: string; a: string };

export type Article = {
  slug: string;
  title: string;
  keyword: string;
  intent: string;
  market?: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  full: boolean;
  date?: string;
  quick: string | null;
  blocks: Block[];
  faq: Faq[];
  source: string;
};

export const ARTICLES = raw as Article[];
export const FULL_ARTICLES = ARTICLES.filter((a) => a.full);
export const PLANNED_ARTICLES = ARTICLES.filter((a) => !a.full);

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function relatedArticles(slug: string, n = 3): Article[] {
  const cur = getArticle(slug);
  if (!cur) return ARTICLES.slice(0, n);
  const words = new Set(cur.keyword.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2));
  const scored = ARTICLES.filter((a) => a.slug !== slug).map((a) => {
    const hay = `${a.title} ${a.keyword}`.toLowerCase();
    let s = 0;
    words.forEach((w) => { if (hay.includes(w)) s += 1; });
    if (a.full) s += 0.5;
    return { a, s };
  });
  scored.sort((x, y) => y.s - x.s);
  return scored.slice(0, n).map((x) => x.a);
}

export function plannedIntro(a: Article): string {
  return `Este guia explica ${a.keyword || a.title.toLowerCase()} — o que é, como funciona com o IPTV Brasil 4K e como aproveitar ao máximo. Você não precisa esperar: comece o teste grátis de 24 horas hoje e teste tudo na sua própria TV — 57.000+ canais, 185.000+ filmes e 49.000+ séries em 4K, com ajuda de instalação no WhatsApp se precisar.`;
}
