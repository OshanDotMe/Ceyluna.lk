// File: src/components/vendors/PortfolioLightbox.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioImage } from '@/types';

export default function PortfolioLightbox({ images }: { images: PortfolioImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, close, next, prev]);

  if (images.length === 0) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <p className="text-obsidian/50 dark:text-ivory/50 text-sm">
          No portfolio images uploaded yet.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="glass rounded-3xl p-3 md:p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-white/50 dark:border-white/10"
            >
              <Image
                src={img.url}
                alt={img.caption || 'Portfolio image'}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/20 backdrop-blur-0 group-hover:backdrop-blur-[1px] transition-all duration-300" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-obsidian/80 backdrop-blur-md flex items-center justify-center px-4"
            onClick={close}
            viewport={{ once: true }}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
                         border border-white/20 backdrop-blur-md
                         flex items-center justify-center text-white transition-colors z-10"
            >
              <X size={20} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
                         border border-white/20 backdrop-blur-md
                         flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              viewport={{ once: true }}
              className="relative w-full max-w-4xl h-[70vh] rounded-2xl overflow-hidden border border-white/10"
            >
              <Image
                src={images[activeIndex].url}
                alt={images[activeIndex].caption || 'Portfolio image'}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
                         border border-white/20 backdrop-blur-md
                         flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-subtle rounded-full px-3 py-1 text-white/80 text-xs">
              {activeIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}