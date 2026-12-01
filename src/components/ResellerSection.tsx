'use client';

import { useState } from 'react';
import { TRIAL_LINK, waLink } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

const RESELLER = {
  Basic: [
    { credits: 12, months: '12 meses', price: 20 },
    { credits: 120, months: '120 meses', price: 200 },
    { credits: 240, months: '240 meses', price: 400 },
  ],
  Premium: [
    { credits: 12, months: '12 meses', price: 40 },
    { credits: 120, months: '120 meses', price: 400 },
    { credits: 240, months: '240 meses', price: 800 },
  ],
};

const PREMIUM_FEATURES = [
  'Qualidade Full HD / 4K',
  '57.000+ canais',
  '185.000+ filmes e 49.000+ séries',
  'Todos os esportes e PPV',
  'Servidores estáveis contra travamento',
  'Sistema white-label para sub-revendedores',
  'Atendimento prioritário no WhatsApp',
];

export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  // SEO: os dois planos ficam sempre no DOM para os buscadores verem os preços
  // dos créditos Basic E Premium; o plano inativo fica escondido por CSS + aria-hidden.
  const packsGrid = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {packs.map((p) => (
          <article key={`${tier}-${p.credits}`} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className={`px-5 py-3 text-center ${isPremium ? 'bg-sun text-pine-deep' : 'bg-pine text-white'}`}>
              <p className="font-display text-base font-bold uppercase tracking-widest">Revenda {tier}</p>
            </div>
            <div className="flex flex-1 flex-col p-6 text-center">
              <p className="font-display text-4xl font-bold text-pine-deep">{p.credits} créditos</p>
              <p className="mt-1 text-slate-600">= {p.months}</p>
              <p className="mt-3 font-display text-4xl font-bold grad-text">${p.price}</p>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={waLink(`olá iptv-brasil-4k.com, quero pedir ${p.credits} créditos ${tier} de revenda ($${p.price}).`)}
                  className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold"
                >
                  <PlayMark />
                  PEDIR {p.credits} CRÉDITOS
                </a>
                <a href={TRIAL_LINK} className="rounded-full border-2 border-pine/30 bg-white px-4 py-3 text-sm font-bold text-pine-deep hover:border-pine">
                  TESTAR GRÁTIS POR 24 HORAS
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-2">
        <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-lg font-bold uppercase tracking-wider ${!premium ? 'bg-pine text-white' : 'border-2 border-pine/15 text-slate-600'}`} aria-pressed={!premium}>Basic</button>
        <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-lg font-bold uppercase tracking-wider ${premium ? 'btn-buy' : 'border-2 border-pine/15 text-slate-600'}`} aria-pressed={premium}><PlayMark className="h-4 w-4" />Premium</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {packsGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {packsGrid(false)}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">Pedido mínimo: 120 créditos em qualquer painel. 1 crédito = 1 mês = 1 aparelho.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center text-2xl text-slate-900">Recursos do painel Premium</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                <PlayMark className="h-4 w-4 shrink-0 text-leaf" />{f}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
