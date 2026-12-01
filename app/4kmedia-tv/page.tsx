import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import CtaPair from '@/components/CtaPair';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: 'IPTV Brasil 4K — Brasileirão e novelas',
  description:
    'IPTV Brasil 4K: 57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em 4K e 8K. Globo, SporTV, Premiere, Brasileirão, Libertadores, novelas e Telecine. Teste grátis.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/4kmedia-tv', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/4kmedia-tv' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Brasil 4K — Assinatura IPTV Premium',
  description:
    'Assinatura IPTV para brasileiros: 57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em 4K e 8K, com Brasileirão, Libertadores, Globo, SporTV, Premiere, novelas, Telecine e HBO.',
  image: 'https://iptv-brasil-4k.com/hero-brasil.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Brasil 4K' },
  offers: [
    { '@type': 'Offer', name: 'Premium 1 mês', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 meses', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 meses', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 meses', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 meses 2 aparelhos', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 meses 3 aparelhos', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 meses 4 aparelhos', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 1 mês', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 meses', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const DEVICES = [
  'Amazon Firestick e Fire TV',
  'Smart TV Samsung e LG',
  'Android TV e Google TV',
  'Apple TV 4K',
  'Celulares e tablets Android e iOS',
  'Windows e Mac',
  'Aparelhos MAG, Enigma2 e Formuler',
  'Nvidia Shield TV',
];

export default function FourKMediaTvPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('IPTV 4K', '/4kmedia-tv')]} />
      <p className="mx-auto w-fit rounded-full border border-leaf/50 px-4 py-1 text-xs font-bold tracking-widest text-pine">O SERVIÇO</p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
        IPTV Brasil 4K — uma assinatura, todos os jogos, todos os filmes, todos os canais
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-slate-600">
        O IPTV Brasil 4K é um serviço de IPTV feito para brasileiros que querem o melhor:
        57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em HD, Full HD, 4K e 8K — com
        Brasileirão, Libertadores, Copa do Brasil, Champions League, novelas da Globo, SporTV,
        Premiere e Telecine no plano Premium. Um login, todas as telas que você tem,
        e um teste grátis de 24 horas antes de pagar qualquer coisa.
      </p>
      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border-4 border-sun/70">
        <Image src="/hero-brasil.jpg" alt="IPTV Brasil 4K — esportes e filmes em 4K em casa" width={1600} height={900} className="w-full object-cover" priority />
      </div>
      <div className="mt-8">
        <CtaPair buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mx-auto max-w-sm" />
        <p className="mt-3 text-center text-sm text-slate-500">Sem dados do cartão. Teste todos os canais na sua própria TV primeiro.</p>
      </div>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">O que você ganha com o IPTV Brasil 4K</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: '57.000+ canais ao vivo', d: 'Globo, SBT, Record, Band, RedeTV! e TV Cultura, mais SporTV, Premiere, ESPN Brasil, BandSports, TNT Sports, GloboNews, CNN Brasil e canais dos EUA e do mundo.' },
            { t: '185.000+ filmes e 49.000+ séries', d: 'Uma biblioteca de vídeo sob demanda que não para de crescer: lançamentos, clássicos, novelas completas e temporadas inteiras, prontos para assistir em até 4K, sem taxa extra de aluguel.' },
            { t: 'Todos os grandes jogos, ao vivo em 4K', d: 'Brasileirão Série A e B, Copa do Brasil, Libertadores, Sul-Americana, Champions League, Copa do Mundo, além de UFC e boxe no PPV do Premium.' },
            { t: 'Canais premium incluídos', d: 'Telecine, HBO, Multishow e GNT vêm com o plano Premium — os filmes e as séries que outros serviços cobram à parte, em uma só assinatura.' },
            { t: 'Imagem em 4K e 8K', d: 'O Premium transmite em HD, Full HD, 4K e 8K onde o canal permite. Uma conexão com cabo ou um Wi-Fi forte (25 Mbps ou mais para 4K) mantém a imagem nítida na noite do jogo.' },
            { t: 'Atendimento no WhatsApp', d: 'Ajuda de verdade: ativação em minutos, instalação remota grátis no seu aparelho e uma pessoa que responde quando um canal precisa de ajuste.' },
          ].map((c) => (
            <div key={c.t} className="card p-6">
              <h3 className="text-lg font-bold text-slate-900">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Os canais que o brasileiro pede primeiro</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          As emissoras, os canais de esporte e os canais premium que aparecem em todo pedido de teste —
          tudo dentro de uma assinatura.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-leaf/40 bg-green-50 px-4 py-1.5 text-sm font-semibold text-pine">{c}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Planos e preços</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          O Premium é o serviço completo — 4K/8K, todos os esportes e PPV, Globo, SporTV, Premiere, Telecine e HBO — a partir de
          $19.99 por um mês, ou $99.99 por um ano inteiro (cerca de $8.33 por mês). O Basic começa em
          $14.99 por mês com 10.000+ canais em HD/FHD. Os planos anuais para vários aparelhos cobrem a casa toda: 2 aparelhos $159.99, 3 aparelhos $224.99, 4 aparelhos $269.99 no Premium.
        </p>
        <div className="mt-8"><PricingSection /></div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Todo plano começa com um teste grátis de 24 horas. Veja a comparação completa na{' '}
          <Link href="/plans" className="font-bold text-leaf">página de planos</Link>.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Funciona em todos os aparelhos que você tem</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEVICES.map((d) => (
            <div key={d} className="card p-4 text-center text-sm font-semibold text-slate-700">{d}</div>
          ))}
        </div>
        <p className="mt-6 text-center text-slate-600">
          A instalação leva cerca de cinco minutos — Firestick com IBO Pro Player via Downloader (peça o código atual no
          WhatsApp), Smart TV com IBO Player, Android TV com TiviMate, ou
          IPTV Smarters Pro no celular e no computador. Passos completos na{' '}
          <Link href="/install" className="font-bold text-leaf">página de instalação</Link>, e
          ajuda grátis na <Link href="/installation-help" className="font-bold text-leaf">página de ajuda de instalação</Link>.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Como funciona o teste grátis</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { n: '1', t: 'Fale conosco no WhatsApp', d: 'Toque no botão de teste e envie a mensagem já pronta — sem dados do cartão, sem formulários.' },
            { n: '2', t: 'Ativamos você em minutos', d: 'Você recebe seus dados de acesso e o aplicativo para instalar no seu aparelho, com ajuda grátis de instalação se quiser.' },
            { n: '3', t: 'Assista a tudo por 24 horas', d: 'Teste seus canais à noite, um filme em 4K e o jogo que importa para você. Pague somente se ficar convencido.' },
          ].map((s) => (
            <div key={s.n} className="card p-5">
              <p className="font-display text-4xl font-bold grad-text">{s.n}</p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Perguntas frequentes</h2>
        <div className="mt-6 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14">
        <TrialBanner title="Teste o IPTV Brasil 4K grátis por 24 horas" text="Todos os canais, todos os esportes, todos os filmes — na sua própria TV, antes de pagar qualquer coisa. Sem dados do cartão." />
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Quer vender IPTV Brasil 4K? Veja o <Link href="/reseller" className="font-bold text-leaf">programa de revenda</Link> — 12 créditos Premium por $40, pedido mínimo de 120 créditos.
      </p>
    </div>
  );
}
