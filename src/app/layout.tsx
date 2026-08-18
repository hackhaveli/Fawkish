import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import '../styles/tailwind.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '900'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4028'),
  title: 'FAWKISH — Premium Men\'s Wear, Redefined',
  description: 'FAWKISH is a contemporary men\'s wear brand crafting heavyweight cotton essentials. Oversized tees, luxury hoodies, Cuban shirts, and structured trousers. Shop via WhatsApp.',
  keywords: ['men\'s wear', 'streetwear', 'premium cotton', 'oversized tees', 'luxury hoodies', 'FAWKISH'],
  openGraph: {
    title: 'FAWKISH — Premium Men\'s Wear, Redefined',
    description: 'Heavyweight cotton. Structured fits. Timeless menswear.',
    siteName: 'FAWKISH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAWKISH — Premium Men\'s Wear',
    description: 'Heavyweight cotton. Structured fits. Timeless menswear.',
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className={dmSans.className}>
        {children}
</body>
    </html>
  );
}