import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de privacidade',
  description:
    'Política de privacidade do IPTV Brasil 4K: quais informações coletamos quando você fala conosco no WhatsApp ou por e-mail, como usamos e como pedir a exclusão.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/privacy-policy', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Política de privacidade', '/privacy-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Política de privacidade</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        O IPTV Brasil 4K respeita sua privacidade. Esta página explica quais informações coletamos, por que coletamos e o que você pode nos pedir para fazer com elas. Se tiver qualquer dúvida sobre esta política, fale conosco no <Link href="/contact" className="font-bold text-leaf">WhatsApp</Link> ou pelo e-mail info@iptv-brasil-4k.com.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Informações que você nos dá</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Quando você fala conosco no WhatsApp ou por e-mail, compartilha seu nome, número de telefone ou endereço de e-mail e o que escrever na mensagem — por exemplo, o tipo do seu aparelho, o plano que quer ou um problema que precisa resolver. Usamos essas informações somente para responder você, ativar um teste ou uma assinatura e ajudar com instalação e atendimento. Não vendemos seus dados de contato para ninguém e não os compartilhamos com anunciantes.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Informações coletadas automaticamente</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Como a maioria dos sites, nossa hospedagem pode registrar informações técnicas básicas, como as páginas que você visita, o horário da visita e o tipo do seu navegador, para manter o site funcionando e entender quais guias os leitores acham úteis. Não usamos essas informações para identificar você pessoalmente.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Este site pode usar um pequeno número de cookies para lembrar suas preferências, como a visualização de preços Basic ou Premium. Você pode apagar os cookies nas configurações do navegador a qualquer momento; o site continua funcionando sem eles.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Seus direitos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Você pode nos pedir a qualquer momento para mostrar as informações que temos sobre você, corrigi-las ou excluí-las. Fale conosco no WhatsApp ou pelo e-mail info@iptv-brasil-4k.com e cuidamos do seu pedido. Guardamos mensagens de pedidos e de atendimento somente pelo tempo necessário para prestar o serviço e lidar com reembolsos conforme nossa <Link href="/refund-policy" className="font-bold text-leaf">política de reembolso</Link>.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Crianças</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Este site é destinado a adultos. Se você tem menos de 18 anos, peça a um pai, mãe ou responsável antes de falar conosco ou pedir uma assinatura.
      </p>
      <p className="mt-6 text-sm text-slate-500">Última atualização: novembro de 2026.</p>
    </article>
  );
}
