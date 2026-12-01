import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contato — WhatsApp',
  description:
    'Fale com o IPTV Brasil 4K no WhatsApp: +212 604 034 330 ou info@iptv-brasil-4k.com. Ajuda grátis e rápida de instalação, testes e atendimento em português.',
  alternates: { canonical: 'https://iptv-brasil-4k.com/contact', languages: { 'pt-BR': 'https://iptv-brasil-4k.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contato', '/contact')} />
      <ContactRedirect />
    </>
  );
}
