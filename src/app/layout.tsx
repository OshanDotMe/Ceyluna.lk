// src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import TopLoader from '@/components/shared/TopLoader';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ceyluna.lk'),
  title: {
    default: 'Ceyluna | Sri Lanka Premier Wedding Directory',
    template: '%s | Ceyluna',
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
    other: [
      {
        rel: 'apple-touch-icon-precomposed',
        url: '/apple-icon-precomposed.png',
      },
    ],
  },
  description: 'Discover and connect with Sri Lanka’s most trusted wedding vendors from photographers to venues.',
  keywords: ['Sri Lanka wedding', 'Wedding vendors', 'Bridal dressing', 'Wedding photographers Sri Lanka'],
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${jakarta.variable} font-body bg-ivory text-obsidian dark:bg-obsidian dark:text-ivory transition-colors duration-300 flex min-h-[100dvh] flex-col`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <TopLoader />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}