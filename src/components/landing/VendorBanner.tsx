// File: src/components/landing/VendorBanner.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const BENEFITS = [
  'Direct leads from real, engaged couples',
  'Zero commission on any booking',
  'A dedicated portfolio & credentials showcase',
];

export default function VendorBanner() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-[2.5rem] overflow-x-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch"
      >
        {/* Left: copy */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <p className="uppercase tracking-widest text-xs text-gold font-semibold mb-3">
            For Wedding Professionals
          </p>
          <h2 className="heading-safe font-heading text-3xl md:text-4xl font-medium mb-4">
            Grow Your Wedding Business{' '}
            <span className="italic text-gradient-cherry dark:text-gradient-gold">with Ceyluna</span>
          </h2>
          <p className="text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70 mb-6 max-w-md">
            Join hundreds of Sri Lankan wedding vendors reaching engaged couples
            directly — no middlemen, no commission cuts.
          </p>

          <ul className="space-y-3 mb-8">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-obsidian/75 dark:text-ivory/75">
                <span className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={12} className="text-gold" />
                </span>
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>

          <motion.div whileTap={{ scale: 0.97 }} className="w-fit" viewport={{ once: true }}>
            <Link
              href="/signup?role=vendor"
              className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-luxury-gold transition-colors"
            >
              Register as Vendor
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Right: image */}
        <div className="relative min-h-[280px] lg:min-h-full">
          <Image
            src="/hero-bg.jpeg"
            alt="Sri Lankan wedding vendor at work"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-obsidian/20 lg:via-transparent" />
        </div>
      </motion.div>
    </section>
  );
}