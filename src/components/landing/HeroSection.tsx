// File: src/components/landing/HeroSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, LayoutGrid, Heart, Store } from 'lucide-react';
import { CATEGORIES, PROVINCES, CULTURAL_TRADITIONS } from '@/lib/constants';
import CustomSelect from '@/components/shared/CustomSelect';

const HERO_IMAGES = [
  '/images/hero-1.jpeg',
  '/images/hero-2.jpeg',
  '/images/hero-3.jpeg',
  '/images/hero-4.jpeg',
  '/images/hero-5.jpeg',
];

const SLIDE_DURATION_MS = 5000;

export default function HeroSection() {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [province, setProvince] = useState('');
  const [query, setQuery] = useState('');
  const [tradition, setTradition] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // Mount Safety Check for SSR Hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Auto-play background image slider (Only starts after hydration mount)
  useEffect(() => {
    if (!isMounted) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(interval);
  }, [isMounted]);

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...CATEGORIES.map((cat) => ({ value: cat.slug, label: cat.name })),
  ];

  const provinceOptions = [
    { value: '', label: 'All Provinces' },
    ...PROVINCES.map((p) => ({ value: p.name, label: p.name })),
  ];

  const traditionOptions = [
    { value: '', label: 'All Traditions' },
    ...CULTURAL_TRADITIONS.map((t) => ({ value: t.value, label: t.label })),
  ];

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (province) params.set('province', province);
    if (query) params.set('q', query);
    if (tradition) params.set('tradition', tradition);
    router.push(`/vendors?${params.toString()}`);
  };

  return (
    <section className="relative overflow-x-clip overflow-y-visible pt-28 pb-32">
      {/* Dynamic Background Carousel */}
      <div className="absolute inset-0 -z-20 bg-obsidian overflow-hidden transform-gpu">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0 transform-gpu"
            style={{ willChange: 'opacity' }}
          >
            <Image
              src={HERO_IMAGES[activeSlide]}
              alt="Sri Lankan wedding celebration"
              fill
              quality={75}
              priority={activeSlide === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/50 via-ivory/20 to-ivory/60 dark:from-obsidian/70 dark:via-obsidian/40 dark:to-obsidian/80" />
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden transform-gpu">
        <div className="absolute -top-40 -left-40 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-cherry/15 dark:bg-cherry/25 rounded-full blur-[60px] sm:blur-[90px] transform-gpu" />
        <div className="absolute -bottom-40 -right-40 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-gold/15 dark:bg-gold/25 rounded-full blur-[60px] sm:blur-[90px] transform-gpu" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10 shadow-md p-6 sm:p-8 md:p-9 rounded-3xl mb-5">
          <p className="uppercase tracking-[0.25em] text-xs sm:text-sm text-cherry dark:text-gold font-semibold mb-3">
            Sri Lanka's Premier Wedding Directory
          </p>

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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto transform-gpu">
              <Link
                href="/vendors"
                prefetch={false}
                className="flex items-center justify-center gap-2 bg-cherry hover:bg-cherry-dark
                           text-white text-sm font-semibold px-8 py-3.5 rounded-full
                           shadow-luxury transition-all duration-300 w-full"
              >
                <Search size={16} />
                Find Vendors
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto transform-gpu">
              <Link
                href="/signup?role=vendor"
                prefetch={false}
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

        {/* Search Bar Section */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-white/10 shadow-lg rounded-2xl md:rounded-2xl p-3
                     grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 max-w-5xl mx-auto items-center">
          
          {/* Category Select */}
          <CustomSelect
            value={category}
            onChange={setCategory}
            options={categoryOptions}
            placeholder="All Categories"
            icon={<LayoutGrid size={18} />}
            className="w-full"
          />

          {/* Province Select */}
          <CustomSelect
            value={province}
            onChange={setProvince}
            options={provinceOptions}
            placeholder="All Provinces"
            icon={<MapPin size={18} />}
            className="w-full"
          />

          {/* Tradition Select */}
          <CustomSelect
            value={tradition}
            onChange={setTradition}
            options={traditionOptions}
            placeholder="All Traditions"
            icon={<Heart size={18} />}
            className="w-full"
          />

          {/* Text Search Input */}
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm
                          bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10
                          focus-within:border-cherry/50 dark:focus-within:border-gold/50 focus-within:ring-2 focus-within:ring-cherry/10 dark:focus-within:ring-gold/10 transition-all">
            <Search size={18} className="text-cherry dark:text-gold shrink-0" />
            <input
              type="text"
              placeholder="Search city or vendor..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full bg-transparent outline-none text-obsidian dark:text-ivory placeholder:text-obsidian/40 dark:placeholder:text-ivory/40"
            />
          </div>

          {/* Search Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleSearch}
            className="bg-cherry hover:bg-cherry-dark text-white text-sm font-medium
                       px-6 py-3 rounded-xl transition-all duration-300 shadow-md h-full min-h-[46px] w-full transform-gpu"
          >
            Search
          </motion.button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs md:text-sm text-obsidian/70 dark:text-ivory/70 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-cherry dark:bg-gold" />
          <span>Verified Vendors</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cherry dark:bg-gold" />
          <span>16 Categories</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cherry dark:bg-gold" />
          <span>All 25 Districts</span>
        </div>
      </div>
    </section>
  );
}