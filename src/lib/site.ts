export const SITE_URL = 'https://iptv-brasil-4k.com';
export const WHATSAPP_NUMBER = '212604034330';
export const WHATSAPP_DISPLAY = '+212 604 034 330';
export const EMAIL = 'info@iptv-brasil-4k.com';

export const TRIAL_MESSAGE =
  'olá iptv-brasil-4k.com, quero começar meu teste grátis de 24 horas.';

export const BUY_MESSAGE =
  'olá iptv-brasil-4k.com, quero comprar uma assinatura.';

export function waLink(message: string = TRIAL_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const TRIAL_LINK = waLink(TRIAL_MESSAGE);
export const BUY_LINK = waLink(BUY_MESSAGE);

export function planBuyMessage(tier: 'Basic' | 'Premium', name: string, price: number): string {
  return `olá iptv-brasil-4k.com, quero comprar o plano ${tier} de ${name} ($${price.toFixed(2)}).`;
}

export type Plan = {
  name: string;
  months: string;
  price: number;
  perMonth?: string;
  devices: number;
};

export const PREMIUM_PLANS: Plan[] = [
  { name: '1 mês', months: '1 mês', price: 19.99, devices: 1 },
  { name: '3 meses', months: '3 meses', price: 49.99, perMonth: '$16.66/mês', devices: 1 },
  { name: '6 meses', months: '6 meses', price: 79.99, perMonth: '$13.33/mês', devices: 1 },
  { name: '12 meses', months: '12 meses', price: 99.99, perMonth: '$8.33/mês', devices: 1 },
  { name: '12 meses — 2 aparelhos', months: '12 meses', price: 159.99, devices: 2 },
  { name: '12 meses — 3 aparelhos', months: '12 meses', price: 224.99, devices: 3 },
  { name: '12 meses — 4 aparelhos', months: '12 meses', price: 269.99, devices: 4 },
];

export const BASIC_PLANS: Plan[] = [
  { name: '1 mês', months: '1 mês', price: 14.99, devices: 1 },
  { name: '3 meses', months: '3 meses', price: 24.99, perMonth: '$8.33/mês', devices: 1 },
  { name: '6 meses', months: '6 meses', price: 39.99, perMonth: '$6.66/mês', devices: 1 },
  { name: '12 meses', months: '12 meses', price: 59.99, perMonth: '$4.99/mês', devices: 1 },
  { name: '12 meses — 2 aparelhos', months: '12 meses', price: 109.99, devices: 2 },
  { name: '12 meses — 3 aparelhos', months: '12 meses', price: 159.99, devices: 3 },
  { name: '12 meses — 4 aparelhos', months: '12 meses', price: 199.99, devices: 4 },
];

export const PREMIUM_FEATURES = [
  '57.000+ canais ao vivo',
  '185.000+ filmes',
  '49.000+ séries',
  'Brasileirão, Libertadores, Copa do Brasil e Champions League',
  'Todos os esportes e PPV incluídos',
  'Globo, SporTV, Premiere, Telecine, HBO e canais premium',
  'Guia de programação (EPG)',
  'Qualidade HD / FHD / 4K / 8K',
  'Transmissão rápida e estável',
  'Atendimento no WhatsApp',
];

export const BASIC_FEATURES = [
  '10.000+ canais',
  '80.000 filmes e séries (VOD)',
  'Brasileirão, Libertadores e Champions League',
  'Guia de programação (EPG)',
  'Atualizações gratuitas',
  'Atendimento no WhatsApp',
  'HD / FHD',
  'Todos os aparelhos',
];

export const CHANNELS = [
  'Globo', 'SporTV', 'Premiere', 'ESPN Brasil', 'BandSports', 'TNT Sports',
  'SBT', 'Record', 'Band', 'RedeTV!', 'TV Cultura', 'GloboNews',
  'Multishow', 'GNT', 'Telecine Premium', 'HBO', 'Combate', 'Disney Channel',
  'Nickelodeon', 'Discovery Kids', 'CNN Brasil', 'Paramount+',
];

export type DeviceGuide = {
  id: string;
  name: string;
  note: string;
  app: string;
  steps: string[];
};

export const DEVICES: DeviceGuide[] = [
  {
    id: 'firestick', name: 'Amazon Firestick / Fire TV', note: 'Fire TV Stick, Stick 4K, Stick 4K Max e Fire TV Cube.',
    app: 'IBO Pro Player via Downloader (peça o código atual no WhatsApp)',
    steps: [
      "Ajustes → Meu Fire TV → Opções de desenvolvedor → ative 'Aplicativos de fontes desconhecidas'.",
      'Instale o aplicativo Downloader na Amazon Appstore e abra-o.',
      'Baixe o IBO Pro Player via Downloader (peça o código atual no WhatsApp) e toque em Ir para iniciar o download.',
      'Instale o IBO Pro Player, abra o aplicativo e anote o endereço MAC + a chave mostrados na tela.',
      'Envie o MAC + a chave para nós no WhatsApp — ativamos sua lista e você reinicia o aplicativo.',
    ],
  },
  {
    id: 'smart-tv', name: 'Smart TV', note: 'Smart TVs Samsung (Tizen) e LG (webOS).',
    app: 'IBO Player / Smart IPTV na loja de aplicativos da TV',
    steps: [
      'Abra a loja de aplicativos da sua TV Samsung ou LG e instale o IBO Player.',
      'Abra o IBO Player e anote o endereço MAC + a chave mostrados na tela.',
      'Envie o MAC + a chave para nós no WhatsApp e ativamos sua lista.',
      'Reinicie o IBO Player — seus canais e filmes carregam automaticamente.',
      'Use o controle remoto para navegar entre TV ao vivo, filmes e séries.',
    ],
  },
  {
    id: 'android', name: 'Celular / tablet Android', note: 'Todos os celulares e tablets Android.',
    app: 'IPTV Smarters Pro / TiviMate',
    steps: [
      'Instale o IPTV Smarters Pro no Google Play.',
      'Escolha "Entrar com Xtream Codes API".',
      'Digite o usuário, a senha e o endereço do servidor que enviamos no WhatsApp.',
      'Toque em Adicionar usuário e aguarde os canais e o guia carregarem.',
      'Comece a assistir — favoritos e catch-up já vêm incluídos.',
    ],
  },
  {
    id: 'android-tv', name: 'Android TV / Google TV', note: 'Android TV, Google TV Streamer, Chromecast com Google TV.',
    app: 'TiviMate',
    steps: [
      'Instale o TiviMate no Google Play da sua Android TV.',
      'Abra o TiviMate e escolha Adicionar lista, depois login Xtream Codes.',
      'Digite o usuário, a senha e o endereço do servidor que enviamos no WhatsApp.',
      'Deixe a lista e o guia atualizarem e navegue pela programação.',
      'Adicione favoritos para ter seus canais principais a um toque.',
    ],
  },
  {
    id: 'iphone', name: 'iPhone / iPad', note: 'Dispositivos iOS e iPadOS.',
    app: 'IPTV Smarters Pro / GSE Smart IPTV',
    steps: [
      'Instale o IPTV Smarters Pro na App Store.',
      'Escolha "Entrar com Xtream Codes API".',
      'Digite o usuário, a senha e o endereço do servidor que enviamos no WhatsApp.',
      'Toque em Adicionar usuário e deixe o guia carregar.',
      'Assista TV ao vivo onde estiver — por Wi-Fi ou dados móveis.',
    ],
  },
  {
    id: 'apple-tv', name: 'Apple TV', note: 'Apple TV 4K e Apple TV HD.',
    app: 'IPTV Smarters Pro / iPlayTV',
    steps: [
      'Instale o aplicativo de IPTV na App Store da Apple TV.',
      'Abra o aplicativo e escolha o login Xtream Codes.',
      'Digite o usuário, a senha e o endereço do servidor que enviamos no WhatsApp.',
      'Aguarde a lista e o guia carregarem.',
      'Navegue pelo guia com o controle Siri Remote.',
    ],
  },
  {
    id: 'mac', name: 'Mac', note: 'Computadores e notebooks macOS.',
    app: 'IPTV Smarters Pro / VLC',
    steps: [
      'Instale o IPTV Smarters Pro para Mac ou abra o VLC.',
      'Entre com os dados Xtream Codes que enviamos no WhatsApp.',
      'Deixe a lista de canais e o guia carregarem.',
      'Use a tela cheia para a melhor experiência.',
      'Fale conosco no WhatsApp se algum canal precisar de atualização.',
    ],
  },
  {
    id: 'windows', name: 'Windows', note: 'Computadores e notebooks Windows 10 e 11.',
    app: 'IPTV Smarters Pro / VLC / MyIPTV Player',
    steps: [
      'Instale o IPTV Smarters Pro para Windows.',
      'Entre com os dados Xtream Codes que enviamos no WhatsApp.',
      'Deixe a lista e o guia carregarem.',
      'Fixe o aplicativo na barra de tarefas para abrir a TV com um clique.',
      'Para 4K, use conexão com cabo (Ethernet) sempre que possível.',
    ],
  },
  {
    id: 'mag', name: 'MAG box', note: 'MAG 524, MAG 540 e outros aparelhos MAG.',
    app: 'Portal embutido (Stalker)',
    steps: [
      'Vá em Ajustes → Ajustes do sistema → Servidores → Portais.',
      'Digite o endereço do portal que enviamos no WhatsApp.',
      'Reinicie o aparelho e deixe o portal carregar.',
      'Seus canais carregam na interface embutida.',
      'Se o portal não carregar, envie seu endereço MAC para nós no WhatsApp.',
    ],
  },
  {
    id: 'enigma2', name: 'Enigma2', note: 'Receptores de satélite Enigma2.',
    app: 'Xtream Codes / lista M3U',
    steps: [
      'Envie os dados do seu aparelho para nós no WhatsApp e deixamos sua linha pronta.',
      'Enviamos a lista / arquivo de canais para o seu receptor.',
      'Envie a lista para o aparelho Enigma2 e reinicie-o.',
      'Os canais aparecem na sua lista de canais.',
      'Fale conosco no WhatsApp se uma lista precisar de atualização.',
    ],
  },
  {
    id: 'formuler', name: 'Formuler', note: 'Formuler Z11 Pro Max e outros aparelhos Formuler.',
    app: 'MYTVOnline',
    steps: [
      'Abra o MYTVOnline no seu aparelho Formuler.',
      'Escolha Adicionar portal e digite os dados do portal que enviamos no WhatsApp.',
      'Conecte e deixe a lista carregar.',
      'Navegue por TV ao vivo, filmes e guia no MYTVOnline.',
      'Use o controle remoto para configurar favoritos e gravações.',
    ],
  },
  {
    id: 'nvidia', name: 'Nvidia Shield', note: 'Nvidia Shield TV e Shield TV Pro.',
    app: 'TiviMate',
    steps: [
      'Instale o TiviMate no Google Play do seu Shield.',
      'Abra o TiviMate e adicione uma lista com login Xtream Codes.',
      'Digite o usuário, a senha e o endereço do servidor que enviamos no WhatsApp.',
      'Deixe o guia atualizar e aproveite a transmissão em 4K.',
      'O Shield lida com 4K e upscaling melhor do que qualquer outro aparelho.',
    ],
  },
  {
    id: 'roku', name: 'Roku', note: 'Aparelhos Roku e TVs Roku.',
    app: 'Espelhamento de tela / transmissão',
    steps: [
      'O Roku não roda aplicativos de IPTV diretamente — use o espelhamento de tela.',
      'Instale o IPTV Smarters Pro no seu celular ou tablet.',
      'Entre com os dados que enviamos no WhatsApp.',
      'Transmita ou espelhe a tela do celular para o seu Roku.',
      'Para a melhor experiência, use um Firestick ou uma Android TV na mesma TV.',
    ],
  },
];

export const HOME_FAQ = [
  { q: 'O que é o IPTV Brasil 4K?', a: 'O IPTV Brasil 4K é uma assinatura de IPTV com 57.000+ canais ao vivo, 185.000+ filmes e 49.000+ séries em HD, Full HD, 4K e 8K, feita para brasileiros — inclusive quem mora nos Estados Unidos. Funciona no Firestick, Smart TV, Android, iOS, Windows, Mac e muito mais, com Globo, SporTV, Premiere, SBT, Record, Band, Telecine e HBO.' },
  { q: 'Como funciona o teste grátis de 24 horas?', a: 'Fale conosco no WhatsApp e ativamos um teste grátis de 24 horas — sem pedir dados do cartão. Teste todos os canais, os esportes e os filmes à noite, antes de pagar qualquer coisa.' },
  { q: 'Qual é a diferença entre Basic e Premium?', a: 'O Basic traz 10.000+ canais e 80.000 filmes e séries em HD/FHD a partir de $14.99 por mês. O Premium traz 57.000+ canais, 185.000 filmes e séries, 4K/8K, todos os esportes e PPV, além de Globo, SporTV, Premiere, HBO e Telecine, a partir de $19.99 por mês.' },
  { q: 'Quais aparelhos são compatíveis?', a: 'Firestick, Fire TV, Smart TVs Samsung e LG, Android TV, celulares e tablets Android e iOS, Apple TV, Windows, Mac, MAG, Enigma2, Formuler, Nvidia Shield e Roku (por espelhamento).' },
  { q: 'Como pago e como funciona o reembolso?', a: 'O pagamento é feito por cartão ou pelos métodos que confirmamos no WhatsApp. Se o serviço não funcionar e nossa equipe não conseguir resolver, você pode pedir reembolso conforme a nossa página de política de reembolso.' },
  { q: 'Posso assistir em mais de um aparelho?', a: 'Sim. Os planos anuais Premium cobrem 2, 3 ou 4 aparelhos ao mesmo tempo — $159.99, $224.99 e $269.99 por ano.' },
  { q: 'O teste grátis de 24 horas é mesmo grátis?', a: 'Sim. O teste dá acesso completo ao Premium por 24 horas — todos os canais, todos os filmes, todos os jogos — e nunca pedimos dados do cartão. Fale conosco no WhatsApp, ativamos em poucos minutos e você testa tudo na sua própria TV.' },
  { q: 'O que acontece quando o teste de 24 horas termina?', a: 'Nada é cobrado e nada é renovado sozinho. O teste simplesmente para. Se você gostou, escolha um plano na página de planos — Basic a partir de $14.99 por mês ou Premium a partir de $19.99 por mês — e fale conosco no WhatsApp para ativar. Se não gostou, você vai embora sem pagar nada.' },
  { q: 'O IPTV Brasil 4K é confiável?', a: 'É uma pergunta justa, e é exatamente para isso que o teste existe. Você não paga nada antes: testa o serviço de verdade grátis por 24 horas, sem dados do cartão, e vê os canais e a qualidade na sua própria TV antes de decidir. Se não funcionar para você, vai embora sem pagar nada. Os preços estão claros na página de planos, o atendimento responde no WhatsApp e os reembolsos seguem a política de reembolso. Somos um site independente de guias e avaliações — veja a página de aviso legal.' },
  { q: 'Como ativo o teste grátis?', a: 'Toque em qualquer botão de teste grátis deste site. Ele abre o WhatsApp com uma mensagem já pronta — é só enviar. Diga qual é o seu aparelho (Firestick, Smart TV, celular ou outro) e enviamos seus dados de acesso e ajudamos na instalação, grátis.' },
];
