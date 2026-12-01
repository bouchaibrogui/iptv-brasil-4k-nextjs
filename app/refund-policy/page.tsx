import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { TRIAL_LINK, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de reembolso',
  description:
    'Política de reembolso do IPTV Brasil 4K: reembolso se o serviço não funcionar e o atendimento não conseguir resolver. Fale conosco no WhatsApp.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/refund-policy', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/refund-policy' } },
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Política de reembolso', '/refund-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Política de reembolso</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Queremos que você fique feliz com o IPTV Brasil 4K. É por isso que toda assinatura começa com um teste grátis de 24 horas — para você testar o serviço na sua própria TV e na sua própria internet antes de pagar qualquer coisa.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Quando você pode receber reembolso</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Se o serviço não funcionar e nossa equipe de atendimento não conseguir resolver, você pode pedir reembolso. Fale conosco no WhatsApp assim que perceber o problema e descreva o que está acontecendo. Os reembolsos voltam para o método de pagamento original em até 5–10 dias úteis.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Quando o reembolso não se aplica</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Problemas causados por aplicativos que não são nossos — por exemplo, problemas do lado do aplicativo TiviMate ou IBO Player.</li>
        <li>Problemas causados pela sua própria conexão de internet ou pelo seu aparelho.</li>
        <li>Créditos de revenda já usados. Créditos usados são substituídos, não reembolsados.</li>
        <li>Assinaturas já assistidas por um período longo após a ativação, sem nenhum contato com o atendimento sobre o problema.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">Como pedir reembolso</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Envie uma mensagem no WhatsApp para +212 604 034 330 com os dados do seu pedido e uma descrição do problema. Nossa equipe tenta resolver primeiro — a maioria dos problemas é resolvida em poucos minutos. Se não for possível resolver, processamos seu reembolso como descrito acima.
      </p>
      <a href={waLink('olá iptv-brasil-4k.com, quero falar sobre um reembolso.')} className="grad-btn mt-8 inline-block rounded-full px-6 py-3 font-bold">FALAR COM O ATENDIMENTO NO WHATSAPP</a>
      <p className="mt-6 text-sm text-slate-500">Ainda em dúvida? <a href={TRIAL_LINK} className="font-bold text-leaf">Comece um teste grátis de 24 horas</a> — sem dados do cartão.</p>
    </article>
  );
}
