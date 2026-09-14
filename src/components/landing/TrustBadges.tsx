// File: src/components/landing/TrustBadges.tsx
'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, BadgeDollarSign, MessageSquare, Globe } from 'lucide-react';

const BADGES = [
  { icon: ShieldCheck, label: 'Verified Directory' },
  { icon: BadgeDollarSign, label: 'No Hidden Fees' },
  { icon: MessageSquare, label: 'Direct Vendor Messaging' },
  { icon: Globe, label: 'Islandwide Coverage' },
];

export default function TrustBadges() {
  return (
    <section className="py-8 px-6 max-w-7xl mx-auto">
      <div className="bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-white/10 rounded-3xl px-6 py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 shadow-sm transform-gpu">
        {BADGES.map((badge, i) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-center gap-2.5 text-sm font-medium text-obsidian/75 dark:text-ivory/75 whitespace-nowrap transform-gpu"
          >
            <badge.icon size={18} className="text-cherry dark:text-gold shrink-0" />
            {badge.label}
          </motion.div>
        ))}
      </div>
    </section>
  );
}