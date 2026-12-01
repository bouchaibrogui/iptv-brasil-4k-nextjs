'use client';

import { useEffect } from 'react';
import { EMAIL, WHATSAPP_DISPLAY, waLink } from '@/lib/site';

export default function ContactRedirect() {
  const link = waLink('olá iptv-brasil-4k.com, preciso de ajuda.');
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = link; }, 4000);
    return () => clearTimeout(t);
  }, [link]);
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Conectando você ao WhatsApp…</h1>
      <p className="mt-4 text-lg text-slate-600">Nossa equipe está a um toque de distância. Se nada acontecer automaticamente, toque no botão abaixo.</p>
      <a href={link} className="grad-btn mt-8 inline-block rounded-full px-8 py-4 text-lg font-bold">
        ABRIR CONVERSA NO WHATSAPP
      </a>
      <p className="mt-8 text-slate-600">{WHATSAPP_DISPLAY}</p>
      <p className="mt-1"><a href={`mailto:${EMAIL}`} className="text-leaf">{EMAIL}</a></p>
      <p className="mt-6 text-sm text-slate-500">Você será redirecionado para o WhatsApp em poucos segundos.</p>
    </div>
  );
}
