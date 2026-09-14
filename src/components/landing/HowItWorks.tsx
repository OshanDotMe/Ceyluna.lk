// File: src/components/landing/HowItWorks.tsx
'use client';

import { motion } from 'framer-motion';
import { LayoutGrid, ClipboardCheck, MessageCircle, HeartHandshake } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: LayoutGrid,
    title: 'Explore & Filter',
    description:
      'Browse 16+ categories across all 25 districts with real-time filters for province, city, and vendor type.',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Compare & Review',
    description:
      'View detailed portfolios, client reviews, ratings, and verified qualifications side by side.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Direct Connection',
    description:
      'Reach out instantly via WhatsApp — no middlemen, no booking fees, no commission markups.',
  },
  {
    number: '04',
    icon: HeartHandshake,
    title: 'Book Your Dream Team',
    description:
      'Finalize your vendors with confidence and step into your wedding day completely stress-free.',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-16 px-6 overflow-hidden">
      {/* Decorative Glow Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-[400px] h-[400px] bg-cherry/10 dark:bg-cherry/15 rounded-full blur-[100px] transform-gpu" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-gold/10 dark:bg-gold/15 rounded-full blur-[100px] transform-gpu" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-2">
            Simple Process
          </p>
          <h2 className="heading-safe font-heading text-4xl md:text-5xl font-medium">
            How It <span className="italic text-gradient-cherry dark:text-gradient-gold">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-white/10 relative rounded-3xl p-6 overflow-hidden shadow-sm hover:shadow-luxury-gold transition-shadow duration-300 transform-gpu"
            >
              {/* Numbered icon badge */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-cherry/5 dark:bg-white/[0.06] border border-cherry/10 dark:border-white/10 flex items-center justify-center">
                  <step.icon size={22} className="text-cherry dark:text-gold" />
                </div>
                <span className="font-heading text-3xl font-light text-cherry/20 dark:text-gold/25">
                  {step.number}
                </span>
              </div>

              <h3 className="heading-safe font-heading text-xl font-medium mb-2">{step.title}</h3>
              <p className="text-sm leading-relaxed text-obsidian/65 dark:text-ivory/65">
                {step.description}
              </p>

              {/* Connector line for desktop */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-cherry/20 dark:bg-gold/25 pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}