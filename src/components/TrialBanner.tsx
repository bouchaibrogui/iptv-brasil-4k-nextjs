import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Teste antes de pagar',
  text = 'Ganhe 24 horas grátis — todos os canais, todos os filmes, todos os jogos. Sem cartão, sem risco, sem pressão: veja com seus próprios olhos primeiro e pague somente quando estiver 100% convencido.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Teste grátis">
      <div className="rounded-3xl bg-pine-deep p-8 text-center text-white sm:p-10">
        <PlayMark className="mx-auto h-9 w-9 text-sun" />
        <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-sun">Teste antes de pagar</p>
        <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">{text}</p>
        <CtaPair dark buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS — SEM CARTÃO" className="mx-auto mt-6 max-w-sm" />
        <p className="mt-4 text-xs text-slate-400">
          ✓ Sem dados do cartão &nbsp;•&nbsp; ✓ Sem fidelidade &nbsp;•&nbsp; ✓ Cancele quando quiser
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Prefere olhar primeiro? <a href="/plans" className="font-bold text-sun">Veja todos os planos e preços</a> — todo plano inclui o teste grátis.
        </p>
      </div>
    </section>
  );
}
