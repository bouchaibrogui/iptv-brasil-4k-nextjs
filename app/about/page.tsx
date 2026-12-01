import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Image from 'next/image';
import PricingSection from '@/components/PricingSection';
import { TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Sobre o IPTV Brasil 4K',
  description:
    'Sobre o IPTV Brasil 4K: IPTV para brasileiros com 57.000+ canais, 185.000+ filmes e 49.000+ séries em 4K. Teste grátis de 24 horas e atendimento no WhatsApp.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/about', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/about' } },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Sobre', '/about')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Sobre o IPTV Brasil 4K</h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-slate-600">
        O IPTV Brasil 4K é um serviço de IPTV feito para quem quer tudo em um só lugar: TV ao vivo do Brasil e do mundo, todos os grandes esportes e uma biblioteca de filmes e séries grande o bastante para substituir vários aplicativos de streaming — por uma fração do preço da TV a cabo. E para o brasileiro que mora nos Estados Unidos, é a TV de casa, em português, na tela da sala.
      </p>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl border-4 border-sun/70">
        <Image src="/hero-brasil.jpg" alt="Noite de filme em casa com o IPTV Brasil 4K" width={1600} height={865} className="w-full object-cover" priority />
      </div>
      <section className="mx-auto mt-12 max-w-4xl">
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
              <tr><td className="border border-slate-200 p-3">Preço a partir de</td><td className="border border-slate-200 p-3">$14.99/mês</td><td className="border border-slate-200 p-3">$19.99/mês</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-center text-3xl font-bold text-slate-900">Escolha seu plano</h2>
        <div className="mt-8"><PricingSection /></div>
        <p className="mt-6 text-center">
          <a href={TRIAL_LINK} className="font-bold text-leaf">Começar um teste grátis de 24h →</a>
        </p>
      </section>
    </div>
  );
}
