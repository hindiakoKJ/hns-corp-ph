import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Every font is self-hosted from app/fonts (latin subset, from Fontsource; SIL Open Font License).
// Nothing is fetched from Google Fonts at build time: next/font/google 15.5 crashes when Google
// returns its newer extension-less font links, which failed builds at random.

// Headlines: DM Serif Display.
const dmSerif = localFont({
  src: [
    { path: './fonts/DMSerifDisplay-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/DMSerifDisplay-latin-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-display', display: 'swap',
});

// Running copy for the oil-painting theme.
const cormorant = localFont({
  src: [
    { path: './fonts/CormorantGaramond-latin.woff2', weight: '300 700', style: 'normal' },
    { path: './fonts/CormorantGaramond-latin-italic.woff2', weight: '300 700', style: 'italic' },
  ],
  variable: '--font-cormorant', display: 'swap',
});

// Small UI text.
const hanken = localFont({ src: './fonts/HankenGrotesk-latin.woff2', weight: '400 700', variable: '--font-hanken', display: 'swap' });

// Older design directions and the /styles lab still use these.
const fraunces = localFont({
  src: [
    { path: './fonts/Fraunces-latin.woff2', weight: '100 900', style: 'normal' },
    { path: './fonts/Fraunces-latin-italic.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--font-fraunces', display: 'swap',
});
const spaceGrotesk = localFont({ src: './fonts/SpaceGrotesk-latin.woff2', weight: '300 700', variable: '--font-space-grotesk', display: 'swap' });
const manrope = localFont({ src: './fonts/Manrope-latin.woff2', weight: '200 800', variable: '--font-manrope', display: 'swap' });
const anton = localFont({ src: './fonts/Anton-latin.woff2', weight: '400', variable: '--font-anton', display: 'swap' });
const plexMono = localFont({
  src: [
    { path: './fonts/IBMPlexMono-latin-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/IBMPlexMono-latin-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/IBMPlexMono-latin-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/IBMPlexMono-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-plex-mono', display: 'swap',
});

export const metadata: Metadata = {
  verification: {
    google: 'ZJarAiHMvsVgLAnxDzp6b5hKwvhldz0CI-mMtAiRKq4',
  },
  title: 'HNS PH Solutions — Sovereign software, engineered for the Philippines',
  description:
    'BIR-compliant, offline-capable, government-ready tools for Filipino businesses, families, and LGUs — one platform, ten products, your data in-country.',
  keywords: [
    'HNS PH Solutions', 'Clerque', 'SariAssist', 'CVAssist', 'AI job application', 'POS Philippines',
    'MSME software Philippines', 'BIR accounting software',
    'Filipino business software', 'PhilGEPS', 'sovereign software',
  ],
  openGraph: {
    title: 'HNS PH Solutions — Sovereign software, engineered for the Philippines',
    description: 'BIR-compliant, offline-capable, government-ready tools for Filipino businesses, families, and LGUs.',
    url: 'https://hnscorpph.com',
    siteName: 'HNS PH Solutions',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} ${plexMono.variable} ${fraunces.variable} ${dmSerif.variable} ${anton.variable} ${hanken.variable} ${cormorant.variable}`}>
      <head>
        {/* Josefin Sans, the site font (KJ's pick S, 2026-12-20): loaded in the browser like /styles does, so builds stay offline */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,400;0,500;0,600;0,700;1,600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
