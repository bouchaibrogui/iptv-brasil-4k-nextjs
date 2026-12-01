import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import BlogIndex from '@/components/BlogIndex';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Blog de IPTV — guias em português',
  description:
    'Guias de IPTV em português: instalação no Firestick, melhor IPTV do Brasil, Brasileirão, Globo, como resolver travamentos, aplicativos e preços — tudo do IPTV Brasil 4K.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/blog', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/blog' } },
};

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Blog IPTV Brasil 4K',
  url: 'https://iptv-brasil-4k.com/blog',
  description: 'Guias de instalação, avaliações e solução de problemas de IPTV do Brasil.',
  inLanguage: 'pt-BR',
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[blogJsonLd, breadcrumbJsonLd('Blog', '/blog')]} />
      <h1 className="text-4xl font-bold text-slate-900">Blog de IPTV</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Guias de instalação, dicas de compra, cobertura de esportes e solução de problemas — todo artigo termina com um teste grátis de 24 horas para você testar por conta própria.
      </p>
      <BlogIndex articles={ARTICLES} />
      <TrialBanner title="Terminou de ler? Teste grátis" text="Tudo nestes guias funciona melhor com uma assinatura de verdade — teste você mesmo grátis por 24 horas, sem dados do cartão. Assine somente quando estiver 100% convencido." />
    </div>
  );
}
