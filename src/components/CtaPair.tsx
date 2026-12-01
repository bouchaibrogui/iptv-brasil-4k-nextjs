import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function PlayMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

/**
 * Par empilhado Comprar + Teste grátis — Comprar SEMPRE em cima, Teste grátis
 * diretamente embaixo. Usado por todos os grupos de CTA do site (hero,
 * preços, rodapé, CTAs de artigos, páginas de instalação e revenda).
 * O banner fixo continua sendo só do teste.
 */
export default function CtaPair({
  buyLabel = 'COMPRAR AGORA',
  trialLabel = 'COMEÇAR MEU TESTE GRÁTIS DE 24 HORAS',
  dark = false,
  className = '',
  buyHref,
  trialHref,
}: {
  buyLabel?: string;
  trialLabel?: string;
  dark?: boolean;
  className?: string;
  buyHref?: string;
  trialHref?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref ?? BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <PlayMark />
        {buyLabel}
      </a>
      <a
        href={trialHref ?? TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/60 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-pine/30 bg-white text-pine-deep hover:border-pine'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
