import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import { BASIC_PLANS, HOME_FAQ, PREMIUM_PLANS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Planos e preços de IPTV',
  description:
    'Preços de IPTV no Brasil: Basic a partir de $14.99/mês e Premium a partir de $19.99/mês. 57.000+ canais, 185.000 filmes e séries, 4K/8K, Brasileirão e novelas. Teste grátis de 24 horas.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/plans', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/plans' } },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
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

const offerFor = (tier: 'Basic' | 'Premium', p: { name: string; months: string; price: number }) => ({
  '@type': 'Offer',
  name: `${tier} ${p.name}`,
  price: p.price.toFixed(2),
  priceCurrency: 'USD',
  availability: 'https://schema.org/InStock',
  shippingDetails: digitalDelivery,
});

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Brasil 4K — Assinatura IPTV Premium',
  description: 'Assinatura IPTV com 57.000+ canais, 185.000+ filmes e 49.000+ séries em 4K e 8K.',
  image: 'https://iptv-brasil-4k.com/hero-brasil.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Brasil 4K' },
  offers: [
    ...BASIC_PLANS.map((p) => offerFor('Basic', p)),
    ...PREMIUM_PLANS.map((p) => offerFor('Premium', p)),
  ],
};

export default function PlansPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('Planos e preços', '/plans')]} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Planos e preços</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Basic ou Premium — troque a chave e todos os preços mudam. Todo plano inclui um teste grátis de 24 horas, sem dados do cartão, e atendimento no WhatsApp.
      </p>
      <div className="mt-10"><PricingSection /></div>
      <TrialBanner title="Ainda em dúvida? Teste antes de pagar" />
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Basic x Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#e8f5ec] text-left text-pine"><th className="border border-slate-200 p-3">Recurso</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Canais ao vivo</td><td className="border border-slate-200 p-3">10.000+</td><td className="border border-slate-200 p-3">57.000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Filmes e séries</td><td className="border border-slate-200 p-3">80.000</td><td className="border border-slate-200 p-3">185.000</td></tr>
              <tr><td className="border border-slate-200 p-3">Qualidade</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Esportes e PPV</td><td className="border border-slate-200 p-3">Brasileirão / Libertadores / Champions</td><td className="border border-slate-200 p-3">Todos os esportes e PPV</td></tr>
              <tr><td className="border border-slate-200 p-3">Canais brasileiros</td><td className="border border-slate-200 p-3">Globo, SBT, Record, Band</td><td className="border border-slate-200 p-3">Globo, SporTV, Premiere, Telecine, HBO</td></tr>
              <tr><td className="border border-slate-200 p-3">12 meses</td><td className="border border-slate-200 p-3">$59.99</td><td className="border border-slate-200 p-3">$99.99</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
