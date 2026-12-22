import type { Metadata } from 'next';
import { Instrument_Serif, Inter_Tight } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });
const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans' });

const titulo = 'Céu Aberto: como os aviões voam, tipos, jatos e história';
const descricao = 'Um guia visual sobre aviação: a física do voo, os tipos de avião, a era do jato, fabricantes, companhias, história e curiosidades.';

const TEMA = `(function(){try{var t=localStorage.getItem('tema');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ceu-aberto-seven.vercel.app'),
  title: titulo,
  description: descricao,
  openGraph: { title: titulo, description: descricao, type: 'website', locale: 'pt_BR', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Concorde ao entardecer, em grande altitude' }] },
  twitter: { card: 'summary_large_image', title: titulo, description: descricao, images: ['/og.jpg'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
