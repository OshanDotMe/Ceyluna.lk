// src/app/layout.tsx
import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import TopLoader from '@/components/shared/TopLoader';
import './globals.css';
import { MotionConfig } from 'framer-motion';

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
  title: 'Ceyluna | Sri Lanka\'s Premier Luxury Wedding Directory',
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
        {/* Mobile Debugger Script */}
        <script src="https://cdn.jsdelivr.net/npm/eruda"></script>
        <script dangerouslySetInnerHTML={{ __html: 'eruda.init();' }} />
      </head>
      <body
        className={`${cormorant.variable} ${jakarta.variable} font-body bg-ivory text-obsidian dark:bg-obsidian dark:text-ivory transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <MotionConfig reducedMotion="always">
            <TopLoader />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}