'use client';

import { useState } from 'react';
import { DEVICES, waLink } from '@/lib/site';
import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Escolha seu aparelho">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${selected.id === d.id ? 'bg-pine text-white' : 'border-2 border-pine/15 text-slate-600 hover:border-pine/40'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" aria-label="Guia passo a passo">
          <div className="bg-pine px-6 py-4 text-white">
            <p className="text-xs font-black uppercase tracking-widest text-sun">Aplicativo recomendado: {selected.app}</p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">{selected.name}</h2>
            <p className="mt-1 text-sm text-slate-200">{selected.note}</p>
          </div>
          <div className="p-6">
            <ol className="space-y-3">
              {selected.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun font-display text-base font-bold text-pine-deep">{i + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <CtaPair buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR TESTE GRÁTIS DE 24H — SEM CARTÃO" className="mx-auto mt-6 max-w-sm" />
            <p className="mt-4 text-center text-sm text-slate-500">
              Precisa de ajuda grátis para instalar?{' '}
              <a href={waLink(`olá iptv-brasil-4k.com, preciso de ajuda grátis para instalar IPTV no meu ${selected.name}.`)} className="font-bold text-leaf">
                Fale conosco no WhatsApp →
              </a>
            </p>
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-4xl font-bold uppercase tracking-wide text-pine-deep">Instalar é mais fácil do que parece</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Instalação remota grátis', 'Envie seu endereço MAC ou o IP do aparelho — configuramos tudo para você em poucos minutos.'],
            ['Funciona em todos os aparelhos', 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — todos compatíveis.'],
            ['Atendimento no WhatsApp', 'Travou em algum passo? Envie uma mensagem e uma pessoa de verdade ajuda você.'],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 font-display text-xl font-bold text-pine-deep">
                <PlayMark className="h-5 w-5 shrink-0 text-leaf" />
                <span className="text-leaf">0{i + 1}</span> {t}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
