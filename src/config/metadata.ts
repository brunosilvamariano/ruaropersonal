import type { Metadata } from 'next';
import shareCover from '@/assets/images/shared/ruaro/share-cover.jpg';
import favicon from '@/assets/images/shared/ruaro/favicon-32.png';
import vectorIcon from '@/assets/images/shared/ruaro/favicon.svg';
import appleIcon from '@/assets/images/shared/ruaro/apple-touch-icon.png';
import portrait from '@/assets/images/pages/home/ruaro/ruaro-portrait.png';
import { personal } from './personal';
import { contact } from './contact';
import { site } from './site';

const metadataBase = new URL(site.url);
const homeUrl = new URL('/', metadataBase).href;
const socialImage = {
  url: new URL(shareCover.src, metadataBase).href,
  width: shareCover.width,
  height: shareCover.height,
  alt: 'Ruaro — Personal training. Treine com propósito.',
  type: 'image/jpeg',
};

export const siteMetadata: Metadata = {
  metadataBase,
  alternates: { canonical: homeUrl },
  applicationName: site.name,
  title: { default: site.title, template: '%s | Ruaro' },
  description: site.description,
  robots: {
    index: site.indexable,
    follow: true,
    ...(site.indexable ? { 'max-image-preview': 'large' as const } : {}),
  },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: 'pt_BR',
    type: 'website',
    url: homeUrl,
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [socialImage],
  },
  icons: {
    icon: [
      { url: favicon.src, type: 'image/png', sizes: '32x32' },
      { url: vectorIcon.src, type: 'image/svg+xml', sizes: 'any' },
    ],
    shortcut: favicon.src,
    apple: [{ url: appleIcon.src, type: 'image/png', sizes: '180x180' }],
  },
};

export const siteStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${homeUrl}#person`,
      name: personal.name,
      url: homeUrl,
      jobTitle: 'Personal trainer',
      image: new URL(portrait.src, metadataBase).href,
      telephone: `+${contact.whatsappNumber}`,
      sameAs: [personal.instagram],
    },
    {
      '@type': 'WebSite',
      '@id': `${homeUrl}#website`,
      url: homeUrl,
      name: site.name,
      description: site.description,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${homeUrl}#person` },
    },
    {
      '@type': 'WebPage',
      '@id': `${homeUrl}#webpage`,
      url: homeUrl,
      name: site.title,
      description: site.description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${homeUrl}#website` },
      mainEntity: { '@id': `${homeUrl}#person` },
    },
  ],
};
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
  };
}
