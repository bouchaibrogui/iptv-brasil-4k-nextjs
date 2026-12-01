import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ResellerSection from '@/components/ResellerSection';
import TrialBanner from '@/components/TrialBanner';

export const metadata: Metadata = {
  title: 'Revenda IPTV — Basic e Premium',
  description:
    'Seja um revendedor de IPTV: créditos Basic a partir de $20 e Premium a partir de $40 para 12 créditos. Pedido mínimo de 120 créditos. Painel white-label e atendimento.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/reseller', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/reseller' } },
};

const resellerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Brasil 4K — Créditos de revenda',
  description: 'Créditos de revenda IPTV: 1 crédito = 1 mês = 1 aparelho. Painéis Basic e Premium.',
  image: 'https://iptv-brasil-4k.com/logo-iptv-brasil-4k.svg',
  brand: { '@type': 'Brand', name: 'IPTV Brasil 4K' },
  offers: [
    { '@type': 'Offer', name: 'Basic 12 créditos', price: '20', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 120 créditos', price: '200', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 240 créditos', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 créditos', price: '40', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 120 créditos', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 240 créditos', price: '800', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

export default function ResellerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[resellerJsonLd, breadcrumbJsonLd('Programa de revenda', '/reseller')]} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Créditos Basic e Premium</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Comece seu próprio negócio de IPTV com nosso painel de revenda. Um crédito equivale a um mês para um aparelho. Venda assinaturas, gerencie clientes e ganhe em cada linha — com sistema white-label para sub-revendedores no Premium.
      </p>
      <div className="mt-10"><ResellerSection /></div>
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Como funciona a revenda</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="card p-5"><h3 className="text-base text-slate-900">1. Compre créditos</h3><p className="mt-1 text-sm text-slate-500">Peça pelo menos 120 créditos no WhatsApp. Basic $20 por 12 créditos, Premium $40 por 12 créditos. Um pedido de 120 créditos custa $200 no Basic ou $400 no Premium; 240 créditos custam $400 no Basic ou $800 no Premium.</p></div>
          <div className="card p-5"><h3 className="text-base text-slate-900">2. Crie linhas</h3><p className="mt-1 text-sm text-slate-500">Use seu painel para criar linhas de 1, 3, 6 ou 12 meses para seus clientes em segundos.</p></div>
          <div className="card p-5"><h3 className="text-base text-slate-900">3. Ganhe e cresça</h3><p className="mt-1 text-sm text-slate-500">Defina seus próprios preços de revenda e fique com a margem. O Premium permite sub-revendedores no seu painel.</p></div>
        </div>
      </section>
      <TrialBanner title="Teste o serviço você mesmo primeiro" text="Ganhe um teste grátis de 24 horas e veja a qualidade que seus clientes recebem — todos os canais, todos os filmes, todos os jogos. Sem dados do cartão." />
    </div>
  );
}
