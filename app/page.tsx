import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd, { homeBreadcrumbJsonLd } from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { PlayMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Brasil 4K | 57.000+ canais em 4K',
  },
  description:
    'IPTV para brasileiros: 57.000+ canais ao vivo, 185.000+ filmes, 49.000+ séries em 4K e 8K. Globo, SporTV, Premiere, Brasileirão, Libertadores e novelas. Teste grátis.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Brasil 4K — Assinatura IPTV Premium',
  description: 'Assinatura IPTV com 57.000+ canais, 185.000+ filmes e 49.000+ séries em 4K e 8K, com Globo, SporTV, Premiere, Brasileirão e novelas.',
  image: 'https://iptv-brasil-4k.com/hero-brasil.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Brasil 4K' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 mês', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 meses', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 meses', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 meses', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 meses 2 aparelhos', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 meses 3 aparelhos', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 meses 4 aparelhos', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 mês', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 meses', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 meses', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 meses', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 meses 2 aparelhos', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 meses 3 aparelhos', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 meses 4 aparelhos', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const RODADA = [
  { jogo: 'Flamengo x Palmeiras', onde: 'Brasileirão — Premiere' },
  { jogo: 'Corinthians x São Paulo', onde: 'Brasileirão — Globo / SporTV' },
  { jogo: 'Grêmio x Internacional', onde: 'Gre-Nal — Premiere' },
  { jogo: 'Atlético-MG x Cruzeiro', onde: 'Clássico mineiro — SporTV' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Canais abertos', channels: ['Globo', 'SBT', 'Record', 'Band', 'RedeTV!', 'TV Cultura'] },
  { title: 'Esportes', channels: ['SporTV', 'Premiere', 'ESPN Brasil', 'BandSports', 'TNT Sports', 'Combate'] },
  { title: 'Filmes e séries', channels: ['Telecine Premium', 'HBO', 'Multishow', 'GNT', 'Paramount+'] },
  { title: 'Notícias', channels: ['GloboNews', 'CNN Brasil'] },
  { title: 'Infantil', channels: ['Disney Channel', 'Nickelodeon', 'Discovery Kids'] },
  { title: 'EUA e mundo', channels: ['ABC', 'NBC', 'CBS', 'FOX', 'ESPN', 'HBO'] },
];

const HOW_IT_WORKS = [
  { n: '1', t: 'Peça o teste grátis', d: 'Fale conosco no WhatsApp e ativamos 24 horas de acesso Premium completo — sem dados do cartão.' },
  { n: '2', t: 'Instale no seu aparelho', d: 'Firestick, Smart TV, celular ou computador: siga o guia de instalação ou deixe que a gente instale para você, grátis.' },
  { n: '3', t: 'Assista ao jogo de hoje', d: 'Brasileirão, novela das nove, jornal, filme em 4K — tudo na mesma assinatura, na sua TV.' },
];

const TRUST_ITEMS = [
  ['Sem dados do cartão', 'Comece o teste grátis sem informar pagamento nenhum.'],
  ['Teste de verdade', '24 horas com acesso Premium completo na sua TV, na sua internet.'],
  ['Preço claro', 'Basic a partir de $14.99/mês, Premium a partir de $19.99/mês — sem taxa escondida.'],
  ['Cancele quando quiser', 'Sem fidelidade. Seu plano termina quando você disser.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, homeBreadcrumbJsonLd()]} />
      {/* HERO — verde escuro do Brasil, duas colunas, imagem à direita */}
      <section className="relative overflow-hidden bg-pine-deep text-white">
        <Particles />
        <div className="brasil-stripe h-2 w-full" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-sun sm:text-sm">Mais de 185.000+ transmissões</p>
            <h1 className="mt-4 font-display text-6xl font-bold uppercase leading-[1.0] tracking-wide sm:text-7xl lg:text-8xl">
              A TV do Brasil <span className="text-sun">em 4K</span>, onde você estiver
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em HD, Full HD, 4K e 8K — na tela que você já tem. Globo, SporTV, Premiere, SBT, Record, Band, Telecine, novelas, Brasileirão, Libertadores e Champions League em uma só assinatura. Teste antes de pagar: experimente tudo grátis por 24 horas, sem dados do cartão. Com medo de pagar antes de ver a qualidade? Não precisa — teste o serviço de verdade, veja os canais e a imagem com seus próprios olhos e pague somente quando estiver 100% convencido.
            </p>
            <CtaPair dark buyLabel="COMPRAR AGORA" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-300">✓ Sem dados do cartão &nbsp;•&nbsp; ✓ Sem fidelidade &nbsp;•&nbsp; ✓ Cancele quando quiser</p>
          </div>
          <div>
            <div className="overflow-hidden rounded-3xl border-4 border-sun/80 shadow-2xl">
              <Image
                src="/hero-brasil.jpg"
                alt="IPTV Brasil 4K — Brasileirão e TV brasileira em 4K em casa"
                width={1600}
                height={900}
                className="kenburns h-72 w-full object-cover sm:h-96"
                priority
              />
            </div>
            <p className="mt-5 text-center text-xs font-black uppercase tracking-[0.25em] text-sun">A rodada que você assiste</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {RODADA.map((r) => (
                <div key={r.jogo} className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
                  <p className="font-display text-xl font-bold tracking-wide text-white">{r.jogo}</p>
                  <p className="text-sm text-slate-300">{r.onde}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NÚMEROS — contadores */}
      <section className="border-b border-slate-200 bg-white" aria-label="Números do serviço">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Canais ao vivo" />
          <Counter bare value={185000} suffix="+" label="Filmes e séries" />
          <Counter bare value={49000} suffix="+" label="Séries na biblioteca" />
          <Counter bare value={24} suffix="h" label="De teste grátis" />
        </div>
      </section>

      {/* CANAIS — 6 grupos em cartões */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Canais">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-leaf">O que você pode assistir</p>
        <h2 className="mt-2 text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Todos os canais brasileiros</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Abertos, esportes, filmes, notícias e infantis — mais os canais dos EUA para quem mora fora do Brasil — tudo em uma assinatura.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border-t-4 border-t-leaf bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-wide text-pine-deep">
                <PlayMark className="h-5 w-5 text-leaf" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c) || ['ABC', 'NBC', 'CBS', 'FOX', 'ESPN'].includes(c)).map((c) => (
                  <li key={c} className="rounded-full bg-green-50 px-3 py-1.5 text-sm font-bold text-pine-deep">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PREÇOS */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-leaf">Nossos planos de IPTV</p>
          <h2 className="mt-2 text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Planos e preços</h2>
          <p className="mt-2 text-center text-slate-500">Escolha um plano — todo botão de compra abre o WhatsApp para ativação imediata.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* COMO FUNCIONA — 3 passos */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Comece em 3 passos</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((s) => (
            <div key={s.n} className="card p-6 text-center">
              <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sun font-display text-3xl font-bold text-pine-deep">{s.n}</p>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-pine-deep">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONFIANÇA — faixa verde escura + CTA */}
      <section className="bg-pine-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-sun">Teste antes de pagar</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-5xl font-bold uppercase leading-tight tracking-wide">Teste grátis. Não pague nada. Teste por 24 horas e fique 100% convencido — só depois assine.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">Ganhe um teste grátis de 24 horas — todos os canais, todos os filmes, todos os jogos. Sem dados do cartão.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(([t, d]) => (
              <div key={t} className="border-l-2 border-sun/60 pl-4">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            ))}
          </div>
          <CtaPair dark buyLabel="COMPRAR AGORA" trialLabel="COMEÇAR MEU TESTE GRÁTIS" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Perguntas frequentes</h2>
        <div className="mt-10 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ÚLTIMOS GUIAS — grade com imagens */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-leaf">Guias de IPTV Brasil</p>
          <h2 className="mt-2 text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Últimos guias</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guias sobre IPTV brasileiro — 4K, Brasileirão, Globo, instalação e como resolver travamentos.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display text-xl font-bold uppercase tracking-wide text-leaf">Ver todos os guias →</Link></p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <PlayMark className="mx-auto h-9 w-9 text-leaf" />
        <h2 className="mt-3 font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Pronto para assistir hoje à noite?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Compre agora e seja ativado em minutos — ou teste tudo grátis por 24 horas primeiro. Sem dados do cartão para o teste.</p>
        <CtaPair buyLabel="COMPRAR AGORA" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
