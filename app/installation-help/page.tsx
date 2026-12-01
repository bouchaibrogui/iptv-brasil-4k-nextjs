import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import CtaPair, { PlayMark } from '@/components/CtaPair';
import { DEVICES, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Ajuda de instalação — 13 aparelhos',
  description:
    'Ajuda grátis de instalação para 13 aparelhos: Firestick, Smart TV, Android, iPhone, Apple TV, Mac, Windows, MAG, Enigma2, Formuler, Shield e Roku. Atendimento no WhatsApp.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/installation-help', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/installation-help' } },
};

export default function InstallationHelpPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Ajuda de instalação', '/installation-help')} />
      <h1 className="text-center font-display text-5xl font-bold uppercase tracking-wide text-pine-deep">Ajuda de instalação</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Instalação remota grátis em todos estes 13 aparelhos. Nossa equipe fala português — escolha seu aparelho e siga o guia, ou envie uma mensagem e instalamos para você.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DEVICES.map((d) => (
          <article key={d.id} className="flex flex-col rounded-3xl border border-slate-200 border-l-4 border-l-leaf bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-pine-deep">{d.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{d.note}</p>
            <p className="mt-2 text-sm"><span className="font-semibold text-pine">Aplicativo:</span> <span className="text-slate-600">{d.app}</span></p>
            <div className="mt-4 flex flex-1 items-end gap-2">
              <Link href="/install" className="rounded-full border-2 border-pine/15 px-4 py-2 text-sm font-bold text-pine-deep hover:border-pine">VER GUIA</Link>
              <a href={waLink(`olá iptv-brasil-4k.com, por favor me ajudem a instalar IPTV no meu ${d.name}.`)} className="btn-buy flex items-center gap-1.5 px-4 py-2 text-sm font-bold">
                <PlayMark className="h-3.5 w-3.5" />INSTALAÇÃO GRÁTIS
              </a>
            </div>
          </article>
        ))}
      </div>
      <section className="mt-14 rounded-3xl bg-pine-deep p-8 text-center text-white sm:p-10" aria-label="Comece agora">
        <PlayMark className="mx-auto h-9 w-9 text-sun" />
        <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">Seu aparelho está pronto?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">Compre uma assinatura e instalamos para você grátis — ou teste tudo primeiro com um teste grátis de 24 horas, sem dados do cartão.</p>
        <CtaPair dark buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mx-auto mt-6 max-w-sm" />
      </section>
    </div>
  );
}
