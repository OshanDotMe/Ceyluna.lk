// File: src/app/layout.tsx
import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'], // trimmed from 5 weights to 3 actually used at scale in headings
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: true,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // trimmed 300/800 — not used anywhere in body copy
  variable: '--font-jakarta',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Ceylon Wedding | Sri Lanka\'s Premier Luxury Wedding Directory',
  description:
    'Connect with Sri Lanka\'s finest wedding vendors — photographers, venues, planners, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Explicit high-priority preload for the Hero background — this is
            the actual LCP background paint, separate from the H1 text fix below. */}
        <link
          rel="preload"
          href="/hero-bg.jpeg"
          as="image"
          fetchPriority="high"
        />
      </head>
      <body
        className={`${cormorant.variable} ${jakarta.variable} font-body bg-ivory text-obsidian dark:bg-obsidian dark:text-ivory transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}