import type { Metadata } from 'next';
import { Space_Mono } from 'next/font/google';
import './globals.css';
import Script from 'next/script';

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FELIPE — Product & Street Photographer Dubai',
  description: 'FELIPE is a product and street photographer based in Dubai. Product photography, street documentary, and visual storytelling for brands and editorial projects.',
  keywords: 'product photographer dubai, street photographer uae, commercial photography dubai, editorial photographer uae',
  openGraph: {
    title: 'FELIPE — Photographer Dubai',
    description: 'Product photography and street documentary. Dubai, UAE.',
    url: 'https://felipe-photo.vercel.app',
    type: 'website',
  },
  alternates: { canonical: 'https://felipe-photo.vercel.app' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'FELIPE',
  jobTitle: 'Photographer',
  description: 'Product and street photographer based in Dubai, UAE',
  url: 'https://felipe-photo.vercel.app',
  address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
  email: 'felipe@felipephoto.com',
  sameAs: ['https://instagram.com/felipe'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceMono.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body style={{ background: '#000', color: '#fff', fontFamily: 'Space Mono, monospace' }}>{children}</body>
    </html>
  );
}
