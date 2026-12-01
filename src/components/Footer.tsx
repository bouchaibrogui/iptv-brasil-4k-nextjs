import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-pine-deep text-slate-300">
      {/* Faixa de CTA do rodapé — Comprar em cima, Teste grátis embaixo. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <PlayMark className="mx-auto h-10 w-10 text-sun" />
          <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide text-white">Teste antes de pagar</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            Teste todos os canais, todos os filmes e todos os jogos grátis por 24 horas — sem dados do cartão. Pague somente quando estiver 100% convencido.
          </p>
          <CtaPair dark buyLabel="COMPRAR AGORA — ASSINAR" trialLabel="COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-slate-400">✓ Sem dados do cartão &nbsp;•&nbsp; ✓ Sem fidelidade &nbsp;•&nbsp; ✓ Cancele quando quiser</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-2xl bg-white px-3 py-2">
            <Image src="/logo-iptv-brasil-4k.svg" alt="IPTV Brasil 4K" width={210} height={44} className="h-11 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            IPTV para brasileiros: 57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em Full HD, 4K e 8K — Brasileirão, Libertadores, novelas, Globo, SporTV e Premiere.
          </p>
        </div>
        <nav aria-label="Explorar">
          <h2 className="font-display text-base font-bold uppercase tracking-wider text-white">Explorar</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">Sobre o IPTV Brasil 4K</Link></li>
            <li><Link href="/plans" className="hover:text-white">Planos e preços</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Programa de revenda</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">IPTV 4K</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Aviso legal</Link></li>
          </ul>
        </nav>
        <nav aria-label="Suporte">
          <h2 className="font-display text-base font-bold uppercase tracking-wider text-white">Suporte</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contato</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-sun hover:text-white">Começar o teste grátis de 24 horas</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Ajuda de instalação</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Política de reembolso</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Política de privacidade</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Termos de serviço</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-base font-bold uppercase tracking-wider text-white">Fale conosco</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('olá iptv-brasil-4k.com, preciso de ajuda.')} className="hover:text-white">WhatsApp — teste grátis e suporte</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-slate-400">
        © 2026 IPTV Brasil 4K. Todos os direitos reservados. O IPTV Brasil 4K é um site independente de guias e avaliações e não é afiliado a nenhuma emissora, operadora ou detentor de canal. Todas as marcas pertencem aos seus respectivos donos.
      </div>
    </footer>
  );
}
