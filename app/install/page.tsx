import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import InstallGuide from '@/components/InstallGuide';
import TrialBanner from '@/components/TrialBanner';

export const metadata: Metadata = {
  title: 'Instalar IPTV — guia para aparelhos',
  description:
    'Instale IPTV em menos de 5 minutos: Firestick, Smart TV, Android, iPhone, Apple TV, Windows e Mac. Passo a passo, com ajuda grátis de instalação pelo WhatsApp.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/install', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/install' } },
};

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Como instalar IPTV no Firestick',
  description: 'Instale o IBO Pro Player no Firestick via Downloader (peça o código atual no WhatsApp) e ative sua lista do IPTV Brasil 4K.',
  inLanguage: 'pt-BR',
  step: [
    { '@type': 'HowToStep', text: "Ajustes → Meu Fire TV → Opções de desenvolvedor → ative 'Aplicativos de fontes desconhecidas'." },
    { '@type': 'HowToStep', text: 'Instale o aplicativo Downloader na Amazon Appstore e abra-o.' },
    { '@type': 'HowToStep', text: 'Baixe o IBO Pro Player via Downloader (peça o código atual no WhatsApp) e toque em Ir para iniciar o download.' },
    { '@type': 'HowToStep', text: 'Instale o IBO Pro Player, abra o aplicativo e anote o endereço MAC + a chave mostrados na tela.' },
    { '@type': 'HowToStep', text: 'Envie o MAC + a chave para nós no WhatsApp — ativamos sua lista e você reinicia o aplicativo.' },
  ],
};

export default function InstallPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[howToJsonLd, breadcrumbJsonLd('Instalar IPTV', '/install')]} />
      <p className="mx-auto w-fit rounded-full border border-leaf/50 px-4 py-1 text-xs font-bold tracking-widest text-pine">GUIAS DE INSTALAÇÃO</p>
      <h1 className="mt-4 text-center text-4xl font-bold text-slate-900">Instale IPTV em qualquer aparelho</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Escolha seu aparelho abaixo e siga o passo a passo. A maioria das instalações leva menos de 5 minutos. Precisa de ajuda? Nossa equipe instala para você pelo WhatsApp, grátis.
      </p>
      <p className="mt-4 text-center text-sm text-slate-500">
        Aplicativo recomendado: <strong className="text-slate-900">IBO Pro Player</strong> — via Downloader (peça o código atual no WhatsApp)
      </p>
      <InstallGuide />
      <TrialBanner title="Chegou agora? Teste grátis primeiro" text="Comece um teste grátis de 24 horas e siga este guia para testar no seu próprio aparelho — todos os canais, todos os filmes, todos os jogos. Sem dados do cartão. Assine somente quando estiver 100% convencido." />
    </div>
  );
}
