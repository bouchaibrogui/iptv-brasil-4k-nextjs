import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Termos de serviço',
  description:
    'Termos de serviço do IPTV Brasil 4K: como funcionam assinaturas, o teste grátis de 24 horas, reembolsos e atendimento, e o que esperamos dos clientes.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/terms-of-service', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/terms-of-service' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Termos de serviço', '/terms-of-service')} />
      <h1 className="text-4xl font-bold text-slate-900">Termos de serviço</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Ao usar iptv-brasil-4k.com, começar um teste grátis ou comprar uma assinatura, você concorda com estes termos. Leia antes de pedir. Se não concordar, não use o serviço.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">O serviço</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        O IPTV Brasil 4K vende assinaturas de IPTV para assistir em casa, para uso pessoal e não comercial. Os planos estão na nossa <Link href="/plans" className="font-bold text-leaf">página de planos</Link>: Basic a partir de $14.99 por mês e Premium a partir de $19.99 por mês, com planos anuais para vários aparelhos. Listas de canais, bibliotecas de vídeo e qualidade de imagem dependem do plano escolhido e podem mudar com o tempo, conforme canais e bibliotecas são atualizados.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Teste grátis de 24 horas</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Todo cliente novo pode começar com um teste grátis de 24 horas, sem dados do cartão. O teste permite testar o serviço na sua própria TV e internet antes de pagar. Um teste por casa. Depois que o teste termina, o serviço para, a menos que você compre um plano.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Sua conta e seus aparelhos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Seus dados de acesso são somente para sua casa. Não os compartilhe publicamente nem os revenda. Um plano de 1 aparelho cobre um aparelho por vez; os planos anuais de 2, 3 e 4 aparelhos cobrem essa quantidade de aparelhos ao mesmo tempo. Usar um plano em mais aparelhos do que ele cobre pode interromper a reprodução. Guarde seus dados de acesso e avise no WhatsApp imediatamente se achar que outra pessoa está usando-os.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Uso justo e uso aceitável</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Use o serviço somente para assistir em casa, para uso pessoal normal. Não retransmita, não grave para redistribuir nem use o serviço de forma que viole a lei do seu país. Podemos suspender uma conta compartilhada com muitas pessoas, revendida sem contrato de revenda ou usada para abusar do serviço, depois de tentar falar com você primeiro.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Pagamentos e reembolsos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        O pagamento é confirmado no WhatsApp antes da ativação. Se o serviço não funcionar e nossa equipe de atendimento não conseguir resolver, você pode pedir reembolso conforme descrito na nossa <Link href="/refund-policy" className="font-bold text-leaf">política de reembolso</Link>.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Atendimento</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        O atendimento está disponível no WhatsApp em +212 604 034 330 e por e-mail em info@iptv-brasil-4k.com, incluindo ajuda grátis de instalação. Veja a <Link href="/installation-help" className="font-bold text-leaf">página de ajuda de instalação</Link> para guias de configuração por aparelho.
      </p>
      <p className="mt-6 text-sm text-slate-500">Última atualização: novembro de 2026.</p>
    </article>
  );
}
