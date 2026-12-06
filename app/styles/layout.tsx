import type { Metadata } from 'next';

// Fonts for the style lab only (/styles, noindex). They load in the visitor's browser from Google Fonts,
// not at build time: next/font/google crashes on Google's newer font links and failed builds at random.
// Each style in styles.css reads its face through a --f-* variable, set below.
const GOOGLE_FONTS =
  'https://fonts.googleapis.com/css2?display=swap'
  + '&family=Limelight&family=Josefin+Sans:wght@300..700&family=Jost:wght@300..800&family=Archivo+Black'
  + '&family=Cormorant+Garamond:ital,wght@0,300..600;1,300..600&family=Bricolage+Grotesque:wght@400..800'
  + '&family=Caveat:wght@400..700&family=Shippori+Mincho:wght@400;700&family=Fredoka:wght@400..700'
  + '&family=Orbitron:wght@400..900&family=Lilita+One&family=Cinzel+Decorative:wght@400;700'
  + '&family=IM+Fell+English:ital@0;1&family=Quicksand:wght@400..700&family=Unbounded:wght@400..800'
  + '&family=Sora:wght@300..800&family=Outfit:wght@300..800&family=Instrument+Serif:ital@0;1'
  + '&family=DM+Mono:wght@400;500';

const FONT_VARS = {
  '--f-limelight': "'Limelight', serif",
  '--f-josefin': "'Josefin Sans', sans-serif",
  '--f-jost': "'Jost', sans-serif",
  '--f-archivo': "'Archivo Black', sans-serif",
  '--f-cormorant': "'Cormorant Garamond', serif",
  '--f-bricolage': "'Bricolage Grotesque', sans-serif",
  '--f-caveat': "'Caveat', cursive",
  '--f-shippori': "'Shippori Mincho', serif",
  '--f-fredoka': "'Fredoka', sans-serif",
  '--f-orbitron': "'Orbitron', sans-serif",
  '--f-lilita': "'Lilita One', sans-serif",
  '--f-cinzel': "'Cinzel Decorative', serif",
  '--f-imfell': "'IM Fell English', serif",
  '--f-quicksand': "'Quicksand', sans-serif",
  '--f-unbounded': "'Unbounded', sans-serif",
  '--f-sora': "'Sora', sans-serif",
  '--f-outfit': "'Outfit', sans-serif",
  '--f-instrument': "'Instrument Serif', serif",
  '--f-dmmono': "'DM Mono', monospace",
} as React.CSSProperties;

export const metadata: Metadata = {
  title: 'HNS Style Lab',
  description: 'The HNS homepage and a social card rendered in 20 graphic design styles.',
  robots: { index: false, follow: false },
};

export default function StylesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={GOOGLE_FONTS} precedence="default" />
      <div style={FONT_VARS}>{children}</div>
    </>
  );
}
