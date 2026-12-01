import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ArticleBody from '@/components/ArticleBody';
import ArticleCard from '@/components/ArticleCard';
import { FreeTrialCta, PricingTableMini, StartGuide } from '@/components/Sections';
import { ARTICLES, getArticle, plannedIntro, relatedArticles } from '@/lib/articles';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    // Artigos só planejados são páginas finas: ficam fora dos resultados de
    // busca até a versão completa ser publicada, para o Google não tratar
    // muitas páginas finas como spam de conteúdo em escala.
    robots: a.full ? undefined : { index: false, follow: false },
    keywords: [a.keyword, 'iptv brasil 4k', 'iptv canais brasileiros', 'iptv brasil teste grátis'],
    alternates: {
      canonical: `${SITE_URL}/blog/${a.slug}`,
      languages: { 'pt-BR': `${SITE_URL}/blog/${a.slug}` },
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/blog/${a.slug}`,
      title: a.metaTitle,
      description: a.metaDescription,
      images: [{ url: a.image, width: 960, height: 540, alt: a.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: a.metaTitle,
      description: a.metaDescription,
      images: [a.image],
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const related = relatedArticles(a.slug, 3);
  const articleJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.metaDescription,
    image: `${SITE_URL}${a.image}`,
    url: `${SITE_URL}/blog/${a.slug}`,
    inLanguage: 'pt-BR',
    author: { '@type': 'Organization', name: 'IPTV Brasil 4K', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'IPTV Brasil 4K', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-iptv-brasil-4k.svg` } },
    datePublished: a.date ?? '2026-11-29',
    dateModified: a.date ?? '2026-11-29',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${a.slug}` },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: a.title, item: `${SITE_URL}/blog/${a.slug}` },
    ],
  };
  const schemas: Record<string, unknown>[] = [breadcrumbJsonLd];
  if (a.full) schemas.unshift(articleJsonLd);
  if (a.faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={schemas} />
      <nav aria-label="Navegação estrutural" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-900">Início</Link> / <Link href="/blog" className="hover:text-slate-900">Blog</Link> / <span className="text-slate-700">{a.title}</span>
      </nav>
      <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900">{a.title}</h1>
      <p className="mt-3 text-sm text-slate-500">
        Foco: <strong className="text-leaf">{a.keyword || 'IPTV'}</strong>
        {' · '}IPTV Brasil 4K{!a.full && ' · Guia curto — a versão completa chega em breve'}
      </p>
      <div className="mt-6 overflow-hidden rounded-3xl">
        <Image src={a.image} alt={a.title} width={960} height={540} className="w-full object-cover" priority />
      </div>

      <FreeTrialCta />

      {a.quick && (
        <aside className="card my-6 border-leaf/40 p-5">
          <h2 className="text-lg text-slate-900">Resposta rápida</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{a.quick}</p>
        </aside>
      )}

      {a.full ? (
        <ArticleBody blocks={a.blocks} />
      ) : (
        <div className="article-body">
          <p>{plannedIntro(a)}</p>
          <p>
            Enquanto isso, a forma mais rápida de avaliar um serviço de IPTV é um teste ao vivo: comece o teste grátis, confira seus canais mais importantes à noite, teste um filme em 4K e fale com o atendimento no WhatsApp se algo parecer errado. Uma noite diz mais do que qualquer avaliação.
          </p>
        </div>
      )}

      <PricingTableMini />
      <StartGuide />

      {a.faq.length > 0 && (
        <section aria-label="Perguntas frequentes" className="my-8">
          <h2 className="text-2xl text-slate-900">Perguntas frequentes</h2>
          <div className="mt-4 space-y-4">
            {a.faq.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <FreeTrialCta title="Teste grátis por 24 horas" />

      <section className="mt-12">
        <h2 className="text-2xl text-slate-900">Artigos relacionados</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {related.map((r) => <ArticleCard key={r.slug} article={r} />)}
        </div>
        <p className="mt-6"><Link href="/blog" className="font-bold text-leaf">← Voltar para todos os artigos</Link></p>
      </section>
    </article>
  );
}
