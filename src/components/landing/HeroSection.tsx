// File: src/components/landing/HeroSection.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, MapPin, LayoutGrid, Store } from 'lucide-react';
import { CATEGORIES, PROVINCES } from '@/lib/constants';
import { Heart } from 'lucide-react';
import { CULTURAL_TRADITIONS } from '@/lib/constants';

export default function HeroSection() {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [province, setProvince] = useState('');
  const [query, setQuery] = useState('');
  const [tradition, setTradition] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (province) params.set('province', province);
    if (query) params.set('q', query);
    if (tradition) params.set('tradition', tradition);
    router.push(`/vendors?${params.toString()}`);
  };

  return (
    <section className="relative flex items-center justify-center overflow-hidden pt-28 pb-14 md:pt-32 md:pb-16">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/hero-bg.jpeg"
          alt="Sri Lankan wedding celebration"
          fill
          priority
          fetchPriority="high"
          quality={65}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/50 via-ivory/20 to-ivory/60 dark:from-obsidian/70 dark:via-obsidian/40 dark:to-obsidian/80" />
      </div>

      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cherry/15 dark:bg-cherry/25 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold/15 dark:bg-gold/25 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/*
          This card no longer has an opacity animation on mount — it renders
          fully visible immediately in server-sent HTML. Framer Motion's
          fade/slide entrance was directly gating LCP behind hydration; the
          H1 inside is the measured LCP element, so it must be paintable
          with zero JS dependency.
        */}
        <div className="bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10 shadow-md p-6 sm:p-8 md:p-9 rounded-3xl mb-5">
          <p className="uppercase tracking-[0.25em] text-xs sm:text-sm text-cherry dark:text-gold font-semibold mb-3">
            Sri Lanka's Premier Wedding Directory
          </p>

          {/* Plain <h1> — no motion wrapper, no initial opacity:0. This is
              the LCP element and must be visible the instant HTML paints. */}
          <h1 className="heading-safe font-heading text-4xl sm:text-6xl md:text-7xl font-medium leading-[1.1] mb-4 text-obsidian dark:text-ivory">
            Where Your{' '}
            <span className="text-gradient-cherry dark:text-gradient-gold italic font-normal">
              Forever
            </span>{' '}
            Begins
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-obsidian/80 dark:text-ivory/80 max-w-2xl mx-auto mb-6 leading-relaxed font-light">
            Discover and connect with Sri Lanka's most trusted wedding vendors
            from photographers to venues, all in one elegant place.
          </p>

          {/* Buttons keep their tap feedback via motion, but no entrance
              fade — they're below the LCP element and this keeps the whole
              card consistent (no partial-fade-in look) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/vendors"
                className="flex items-center justify-center gap-2 bg-cherry hover:bg-cherry-dark
                           text-white text-sm font-semibold px-8 py-3.5 rounded-full
                           shadow-luxury transition-all duration-300 w-full"
              >
                <Search size={16} />
                Find Vendors
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/signup?role=vendor"
                className="flex items-center justify-center gap-2 bg-transparent
                           border-2 border-cherry dark:border-gold text-cherry dark:text-gold
                           hover:bg-cherry hover:text-white dark:hover:bg-gold dark:hover:text-obsidian
                           text-sm font-semibold px-8 py-3.5 rounded-full transition-colors w-full"
              >
                <Store size={16} />
                Join as a Vendor
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-white/10 shadow-md rounded-2xl md:rounded-full p-3 md:p-2.5
                     flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-3xl mx-auto">
          <div className="flex items-center gap-2 px-4 py-3 flex-1 border-b md:border-b-0 md:border-r border-cherry/10 dark:border-gold/10">
            <LayoutGrid size={18} className="text-cherry dark:text-gold shrink-0" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer text-obsidian dark:text-ivory truncate"
            >
              <option value="" className="bg-ivory dark:bg-obsidian">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug} className="bg-ivory dark:bg-obsidian">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 px-4 py-3 flex-1 border-b md:border-b-0 md:border-r border-cherry/10 dark:border-gold/10">
            <MapPin size={18} className="text-cherry dark:text-gold shrink-0" />
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer text-obsidian dark:text-ivory truncate"
            >
              <option value="" className="bg-ivory dark:bg-obsidian">All Provinces</option>
              {PROVINCES.map((p) => (
                <option key={p.name} value={p.name} className="bg-ivory dark:bg-obsidian">
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 px-4 py-3 flex-1 border-b md:border-b-0 md:border-r border-cherry/10 dark:border-gold/10">
            <Heart size={18} className="text-cherry dark:text-gold shrink-0" />
            <select
              value={tradition}
              onChange={(e) => setTradition(e.target.value)}
              className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer text-obsidian dark:text-ivory truncate"
            >
              <option value="" className="bg-ivory dark:bg-obsidian">All Traditions</option>
              {CULTURAL_TRADITIONS.map((t) => (
                <option key={t.value} value={t.value} className="bg-ivory dark:bg-obsidian">
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 px-4 py-3 flex-1">
            <Search size={18} className="text-cherry dark:text-gold shrink-0" />
            <input
              type="text"
              placeholder="Search city or vendor..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full bg-transparent text-sm outline-none text-obsidian dark:text-ivory placeholder:text-obsidian/40 dark:placeholder:text-ivory/40"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleSearch}
            className="bg-cherry hover:bg-cherry-dark text-white text-sm font-medium
                       px-8 py-3 rounded-xl md:rounded-full transition-all duration-300 shadow-md shrink-0"
          >
            Search
          </motion.button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs md:text-sm text-obsidian/70 dark:text-ivory/70 font-medium">
          <span>500+ Verified Vendors</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cherry dark:bg-gold" />
          <span>16 Categories</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cherry dark:bg-gold" />
          <span>All 25 Districts</span>
        </div>
      </div>
    </section>
  );
}