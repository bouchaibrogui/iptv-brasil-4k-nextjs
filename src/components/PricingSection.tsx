'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, planBuyMessage, waLink } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

function planBadge(name: string): string | undefined {
  if (name === '3 meses') return 'Economize 17%';
  if (name === '6 meses') return 'Melhor custo-benefício';
  if (name === '12 meses') return 'MAIS POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MAIS POPULAR';
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm ${popular ? 'border-sun ring-2 ring-sun/70' : 'border-slate-200'}`}>
      <div className={`flex items-center justify-between px-5 py-3 ${popular ? 'bg-sun text-pine-deep' : 'bg-pine text-white'}`}>
        <h3 className="font-display text-lg font-bold uppercase tracking-wider">{tier} — {name}</h3>
        {badge && (
          <span className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-black ${popular ? 'bg-pine-deep text-white' : 'bg-white/15 text-white'}`}>
            <PlayMark className="h-3 w-3" />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {perMonth && <p className="text-xs text-slate-500">{perMonth} (em vez de {'$'}{baseMonthly}/mês)</p>}
        <p className="mt-2 flex items-start text-pine-deep">
          <span className="mt-2 text-lg font-bold">$</span>
          <span className="font-display text-5xl font-bold leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <PlayMark className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={waLink(planBuyMessage(tier, name, price))} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <PlayMark />
            COMPRAR AGORA — ASSINAR
          </a>
          <a href={TRIAL_LINK} className="rounded-full border-2 border-pine/30 bg-white px-4 py-3 text-center text-sm font-bold text-pine-deep hover:border-pine">
            TESTE GRÁTIS — 24H GRÁTIS
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          Teste: acesso Premium completo, sem cartão. Pague só se ficar convencido.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: os dois planos ficam sempre no DOM para os buscadores verem os preços
  // Basic E Premium; o plano inativo fica escondido por CSS + aria-hidden.
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Planos e preços">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border-2 border-pine/15 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-lg font-bold uppercase tracking-wider ${!premium ? 'bg-pine text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-lg font-bold uppercase tracking-wider ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><PlayMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
