export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IPTV Brasil 4K',
    alternateName: ['IPTV Brasil', 'iptv-brasil-4k'],
    url: 'https://iptv-brasil-4k.com/',
    logo: 'https://iptv-brasil-4k.com/logo-iptv-brasil-4k.svg',
    description: 'IPTV para brasileiros: 57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em 4K e 8K, com Globo, SporTV, Premiere, Brasileirão e novelas. Teste grátis de 24 horas.',
    email: 'info@iptv-brasil-4k.com',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+212-604-034-330',
      contactType: 'customer service',
      email: 'info@iptv-brasil-4k.com',
      availableLanguage: ['Portuguese'],
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'IPTV Brasil 4K',
    url: 'https://iptv-brasil-4k.com/',
    inLanguage: 'pt-BR',
  };
}

export function breadcrumbJsonLd(pageName: string, pagePath: string) {
  const base = orgJsonLd().url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: base },
      { '@type': 'ListItem', position: 2, name: pageName, item: `${base}${pagePath}` },
    ],
  };
}

export function homeBreadcrumbJsonLd() {
  const base = orgJsonLd().url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${base}/` }],
  };
}
