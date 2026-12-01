import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

export function FreeTrialCta({ title = 'Comece seu teste grátis de 24 horas' }: { title?: string }) {
  return (
    <div className="my-8 rounded-3xl border-l-4 border-leaf bg-green-50/70 p-6 text-center sm:p-8">
      <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-pine-deep">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-slate-600">Sem dados do cartão. Teste todos os canais, todos os esportes e todos os filmes na sua própria TV primeiro.</p>
      <CtaPair buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mx-auto mt-5 max-w-sm" />
      <p className="mt-4 text-sm text-slate-500">
        Ou veja <Link href="/plans" className="font-bold text-leaf">todos os planos e preços</Link> primeiro.
      </p>
    </div>
  );
}

export function PricingTableMini() {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#e8f5ec] text-left text-pine">
            <th className="border border-slate-200 p-3">Plano</th>
            <th className="border border-slate-200 p-3">Canais</th>
            <th className="border border-slate-200 p-3">Filmes e séries</th>
            <th className="border border-slate-200 p-3">Qualidade</th>
            <th className="border border-slate-200 p-3">Preço</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 meses</td>
            <td className="border border-slate-200 p-3">10.000+</td>
            <td className="border border-slate-200 p-3">80.000</td>
            <td className="border border-slate-200 p-3">HD / FHD</td>
            <td className="border border-slate-200 p-3">$59.99</td>
          </tr>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 meses</td>
            <td className="border border-slate-200 p-3">57.000+</td>
            <td className="border border-slate-200 p-3">185.000</td>
            <td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td>
            <td className="border border-slate-200 p-3">$99.99</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">
        Basic a partir de $14.99/mês, Premium a partir de $19.99/mês. Premium para vários aparelhos: 2 aparelhos $159.99, 3 aparelhos $224.99, 4 aparelhos $269.99 por ano.
      </p>
    </div>
  );
}

export function StartGuide() {
  const steps = [
    { n: '1', t: 'Comece o teste grátis', d: 'Fale conosco no WhatsApp — a ativação leva poucos minutos, sem dados do cartão.' },
    { n: '2', t: 'Instale o aplicativo', d: 'Firestick: IBO Pro Player via Downloader (peça o código atual no WhatsApp). Smart TV, Android, iOS e mais — veja a página de instalação.' },
    { n: '3', t: 'Assista a tudo', d: 'Entre com os dados que enviamos e curta 57.000+ canais e 185.000+ filmes e séries.' },
  ];
  return (
    <section aria-label="Como começar" className="my-8">
      <h2 className="text-2xl text-slate-900">Comece em 3 passos</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="card p-4">
            <p className="font-display text-4xl font-bold grad-text">{s.n}</p>
            <h3 className="mt-1 text-base text-slate-900">{s.t}</h3>
            <p className="mt-1 text-sm text-slate-500">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
