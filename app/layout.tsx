import type { Metadata } from 'next';
import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/src/components/mineral/ThemeProvider';
import { SiteHeader } from '@/src/components/navigation/SiteHeader';
import { SiteFooter } from '@/src/components/navigation/SiteFooter';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'enne — Inteligencia en común',
  description:
    'Inteligencia artificial en español construida en común. Comunidad temprana, sistema gráfico Forma, archivo geométrico e inventario de computación heterogénea.',
  openGraph: {
    title: 'enne — Inteligencia en común',
    description:
      'Inteligencia artificial en español construida en común. Comunidad temprana, sistema gráfico Forma e inventario de computación heterogénea.',
    type: 'website',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'enne — Inteligencia en común',
    description: 'Inteligencia artificial en español construida en común.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} ${ibmPlexMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[var(--surface-bg)] text-[var(--ink-primary)] font-sans antialiased">
        <ThemeProvider>
          <a
            href="#contenido-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--accent-primary)] focus:text-[var(--accent-primary-fg)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded-[2px]"
          >
            Saltar al contenido principal
          </a>
          <SiteHeader />
          <main id="contenido-principal" className="flex-1 w-full">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
