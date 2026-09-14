// File: src/components/shared/Footer.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CATEGORIES, PROVINCES, SITE_CONFIG } from '@/lib/constants';

export default function Footer() {
  const featuredCategories = CATEGORIES.slice(0, 8);
  const featuredProvinces = PROVINCES.slice(0, 6);

  return (
    <footer className="relative pt-16 pb-8 mt-24 overflow-hidden transform-gpu">
      <div className="absolute inset-0 -z-10 bg-obsidian" />
      
      {/* Hardware-accelerated background ambient glow for WebKit */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none transform-gpu">
        <div className="absolute top-0 left-1/4 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-cherry/20 rounded-full blur-[60px] sm:blur-[90px] transform-gpu" />
        <div className="absolute bottom-0 right-1/4 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-gold/15 rounded-full blur-[60px] sm:blur-[90px] transform-gpu" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white/[0.06] border border-white/10 shadow-2xl rounded-[2rem] p-8 md:p-10 mb-8 transform-gpu">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-luxury shrink-0">
                  <Image src="/logo.png" alt={SITE_CONFIG.name} fill sizes="40px" className="object-cover" />
                </div>
                <h3 className="heading-safe font-heading text-2xl font-semibold text-gradient-gold">
                  {SITE_CONFIG.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ivory/65 mb-5">
                {SITE_CONFIG.tagline}. Connecting couples with Sri Lanka's finest
                wedding artisans.
              </p>

              <div className="flex gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors group"
                >
                  <svg
                    className="w-4 h-4 fill-current text-ivory group-hover:text-gold transition-colors"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/10 hover:bg-gold/20 flex items-center justify-center transition-colors group"
                >
                  <svg
                    className="w-4 h-4 fill-current text-ivory group-hover:text-gold transition-colors"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-gold mb-4">
                Categories
              </h4>
              <ul className="space-y-2.5">
                {featuredCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/vendors?category=${cat.slug}`}
                      prefetch={false}
                      className="text-sm leading-relaxed text-ivory/65 hover:text-gold transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-gold mb-4">
                Explore by Province
              </h4>
              <ul className="space-y-2.5">
                {featuredProvinces.map((prov) => (
                  <li key={prov.name}>
                    <Link
                      href={`/vendors?province=${encodeURIComponent(prov.name)}`}
                      prefetch={false}
                      className="text-sm leading-relaxed text-ivory/65 hover:text-gold transition-colors"
                    >
                      {prov.name} Province
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-gold mb-4">
                Get in Touch
              </h4>
              <ul className="space-y-3.5 text-sm text-ivory/65">
                <li className="flex items-center gap-2">
                  <Mail size={14} className="text-gold shrink-0" />
                  <span className="truncate">hello@ceyluna.lk</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-gold shrink-0" />
                  <span className="truncate">+94 76 990 3508</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={14} className="text-gold shrink-0" />
                  <span className="truncate">Colombo, Sri Lanka</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="h-px bg-white/10 mb-6" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory/50">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="/terms" prefetch={false} className="hover:text-gold transition-colors">
                Terms
              </Link>
              <Link href="/privacy" prefetch={false} className="hover:text-gold transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}