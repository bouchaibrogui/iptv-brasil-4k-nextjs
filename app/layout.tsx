import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-brasil-4k.com'),
  title: {
    default: 'IPTV Brasil 4K | 57.000+ canais em 4K',
    template: '%s | IPTV Brasil 4K',
  },
  description:
    'IPTV para brasileiros: 57.000+ canais ao vivo, 185.000+ filmes, 49.000+ séries em 4K e 8K. Globo, SporTV, Premiere, Brasileirão, Libertadores, novelas e muito mais. Teste grátis de 24 horas.',
  keywords: ['iptv brasil 4k', 'melhor iptv brasil', 'iptv canais brasileiros', 'iptv brasileirão', 'iptv globo', 'iptv brasil teste grátis'],
  alternates: {
    canonical: 'https://iptv-brasil-4k.com/',
    languages: { 'pt-BR': 'https://iptv-brasil-4k.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-brasil-4k.com/',
    siteName: 'IPTV Brasil 4K',
    title: 'IPTV Brasil 4K | 57.000+ canais em 4K',
    description: '57.000+ canais, 185.000+ filmes, 49.000+ séries em 4K e 8K. Globo, SporTV, Premiere, Brasileirão e novelas. Teste grátis de 24 horas.',
    images: [{ url: '/hero-brasil.jpg', width: 1600, height: 900, alt: 'IPTV Brasil 4K — TV brasileira em 4K em casa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Brasil 4K | 57.000+ canais em 4K',
    description: '57.000+ canais, 185.000+ filmes, 49.000+ séries em 4K e 8K. Teste grátis de 24 horas.',
    images: ['/hero-brasil.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon.png' }, { url: '/logo-iptv-brasil-4k.svg', type: 'image/svg+xml' }], apple: '/favicon.png' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
