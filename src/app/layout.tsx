import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { sans } from '@/styles/fonts';
import { Header } from '@/components/layout/header/header';
import { Footer } from '@/components/layout/footer/footer';
import { AnchorNavigation } from '@/components/layout/anchor-navigation';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
import { siteMetadata } from '@/config/metadata';
import '@/styles/globals.css';
import '@/styles/site.css';
export const viewport: Viewport = { themeColor: '#0a0e0d' };
export const metadata: Metadata = siteMetadata;
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={sans.variable}>
      <body>
        <a href="#conteudo" className="skip">
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
        <AnchorNavigation />
        <a
          className="floating-contact"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com Ruaro pelo WhatsApp"
        >
          <WhatsAppIcon size={30} />
          <span className="tw:sr-only">Conversar pelo WhatsApp</span>
        </a>
      </body>
    </html>
  );
}
