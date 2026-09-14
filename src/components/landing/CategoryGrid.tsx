// File: src/components/landing/CategoryGrid.tsx
'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';

export default function CategoryGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (amount: number) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="py-16 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8 px-6 flex-wrap gap-4">
        <div>
          <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-2">
            Browse
          </p>
          <h2 className="heading-safe font-heading text-4xl md:text-5xl font-medium">
            Every Detail, <span className="italic text-gradient-cherry dark:text-gradient-gold">Curated</span>
          </h2>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => scrollBy(-320)}
            aria-label="Scroll left"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/80 dark:bg-neutral-800/80 border border-neutral-200 dark:border-white/10 hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scrollBy(320)}
            aria-label="Scroll right"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/80 dark:bg-neutral-800/80 border border-neutral-200 dark:border-white/10 hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide px-6 pb-2 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            className="shrink-0 w-[220px] md:w-[260px] snap-start transform-gpu"
          >
            <Link
              href={`/vendors?category=${cat.slug}`}
              prefetch={false}
              className="group relative block h-64 rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Crisp, unfiltered image */}
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                quality={75}
                sizes="260px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 transform-gpu"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent pointer-events-none" />

              {/* Fixed backdrop-blur crash on horizontal scroll cards */}
              <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-obsidian/40 border border-white/30 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/40 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-sm">→</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-heading text-white text-lg font-medium leading-snug">
                  {cat.name}
                </h3>
                <p className="text-white/75 text-xs leading-relaxed mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}