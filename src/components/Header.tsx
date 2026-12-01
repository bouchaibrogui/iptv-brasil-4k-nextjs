'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Início' },
  { href: '/plans', label: 'Planos' },
  { href: '/install', label: 'Instalar' },
  { href: '/reseller', label: 'Revenda' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contato' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <PlayMark className="h-3.5 w-3.5" />
        COMPRAR
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-full border-2 border-pine/30 bg-white px-4 py-2 text-xs font-bold text-pine-deep hover:border-pine sm:text-sm"
      >
        TESTE GRÁTIS
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-sm">
      {/* Faixa verde/amarela do Brasil */}
      <div className="h-1.5 w-full bg-gradient-to-r from-leaf via-sun to-leaf" aria-hidden="true" />
      {/* Banner fixo — só do teste (um banner, não um grupo de CTA). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-pine-deep px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <PlayMark className="h-4 w-4 text-sun" />
        TESTE ANTES DE PAGAR&nbsp;—&nbsp;<span className="font-semibold text-sun">Teste grátis. Pague somente quando estiver 100% convencido.</span>
      </a>
      <div className="border-b border-pine/15 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center" aria-label="IPTV Brasil 4K — início">
            <Image src="/logo-iptv-brasil-4k.svg" alt="IPTV Brasil 4K" width={210} height={44} className="h-11 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`font-display text-lg font-bold uppercase tracking-wider ${pathname === n.href ? 'text-leaf' : 'text-slate-700 hover:text-pine'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden sm:block">
            <HeaderCtas />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border-2 border-pine/20 px-3 py-2 font-bold text-pine-deep lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t border-pine/15 bg-pine-deep px-4 py-4 lg:hidden" aria-label="Navegação móvel">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display text-xl font-bold uppercase tracking-wider text-white">
                {n.label}
              </Link>
            ))}
            <div className="mt-3">
              <HeaderCtas onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
