import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description:
    'Aviso legal do IPTV Brasil 4K: um site independente de guias e avaliações, sem afiliação com nenhuma emissora ou operadora. Leia como funcionam nossas avaliações, preços e informações de canais.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/disclaimer', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Aviso legal', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Aviso legal</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        O IPTV Brasil 4K é um site independente de guias e avaliações. <strong className="text-slate-900">Não somos afiliados a nenhuma emissora, operadora, detentor de canal ou serviço de streaming</strong> mencionado neste site. Todas as marcas, nomes de canais e logotipos mencionados aqui pertencem aos seus respectivos donos.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">O que é este site</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Nossos artigos avaliam, comparam e explicam serviços de IPTV para brasileiros — inclusive quem mora nos Estados Unidos — e nossas páginas de assinatura descrevem o serviço de IPTV vendido por este site, com um teste grátis de 24 horas para você testar na sua própria TV antes de pagar. Não operamos, hospedamos nem transmitimos nenhum canal e não vendemos acesso às transmissões de nenhum serviço de terceiros.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Preços e disponibilidade podem mudar</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Preços, listas de canais, recursos e compatibilidade com aparelhos neste site refletem o que estava disponível quando cada página foi escrita. A grade de canais muda com o tempo, e um canal listado em uma avaliação pode mudar, trocar de nome ou sair da grade. Os preços da nossa <Link href="/plans" className="font-bold text-leaf">página de planos</Link> são os preços válidos no momento do pedido. Se algo parecer desatualizado, fale conosco no <Link href="/contact" className="font-bold text-leaf">WhatsApp</Link> e confirmamos antes de você pagar.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Avaliações são opiniões, não garantias</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Nossas avaliações descrevem nossos próprios testes e a experiência de uso do serviço em uma internet residencial típica. Sua experiência depende da velocidade da sua internet, do seu aparelho, do seu Wi-Fi e da sua rede local. É por isso que todo plano começa com um teste grátis de 24 horas: teste seus próprios canais, na sua própria casa, à noite, antes de gastar qualquer coisa.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Aplicativos e aparelhos de terceiros</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Os guias de instalação deste site mencionam aplicativos de terceiros como TiviMate, IBO Player e IPTV Smarters Pro, e aparelhos como Amazon Firestick, Smart TVs Samsung e LG e Apple TV. Esses aplicativos e aparelhos são feitos por outras empresas, e não somos afiliados a elas. Siga os termos de cada aplicativo e instale aplicativos somente da loja oficial do seu aparelho.
      </p>
      <p className="mt-6 text-sm text-slate-500">Dúvidas? Fale conosco no WhatsApp ou pelo e-mail info@iptv-brasil-4k.com.</p>
    </article>
  );
}
