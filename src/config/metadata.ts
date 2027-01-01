import type { Metadata } from 'next';
import shareCover from '@/assets/images/shared/ruaro/share-cover.jpg';
import favicon from '@/assets/images/shared/ruaro/favicon-32.png';
import vectorIcon from '@/assets/images/shared/ruaro/favicon.svg';
import appleIcon from '@/assets/images/shared/ruaro/apple-touch-icon.png';
import { site } from './site';

const deploymentHost =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_URL || process.env.VERCEL_BRANCH_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const metadataBase = new URL(
  site.url ||
    (deploymentHost
      ? `https://${deploymentHost}`
      : `http://localhost:${process.env.PORT || 3000}`),
);
const socialImage = {
  url: new URL(shareCover.src, metadataBase).href,
  width: shareCover.width,
  height: shareCover.height,
  alt: 'Ruaro — Personal training. Treine com propósito.',
  type: 'image/jpeg',
};

export const siteMetadata: Metadata = {
  metadataBase,
  ...(site.url ? { alternates: { canonical: '/' } } : {}),
  applicationName: site.name,
  title: { default: site.title, template: '%s | Ruaro' },
  description: site.description,
  robots: { index: site.indexable, follow: true },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: 'pt_BR',
    type: 'website',
    url: metadataBase.origin,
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
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    ...(site.url ? { alternates: { canonical: path } } : {}),
  };
}
