// File: src/components/landing/WhyChooseMyWed.tsx
'use client';

import { motion } from 'framer-motion';
import { MessageCircle, ShieldCheck, MapPin, ReceiptText } from 'lucide-react';

const FEATURES = [
  {
    icon: MessageCircle,
    title: 'Direct Contact',
    description: 'Talk directly to vendors via WhatsApp or phone — zero commissions, zero booking markups.',
  },
  {
    icon: ShieldCheck,
    title: '100% Verified Artisans',
    description: 'A curated list of Sri Lanka\'s top-rated wedding professionals, reviewed and approved.',
  },
  {
    icon: MapPin,
    title: 'Location-Based Search',
    description: 'Find vendors specifically in your province, district, or city — no scrolling through irrelevant results.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Pricing',
    description: 'Clear starting rates and downloadable qualifications, so there are no surprises later.',
  },
];

export default function WhyChooseMyWed() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-2">
          The Femmora Weddings Difference
        </p>
        <h2 className="heading-safe font-heading text-4xl md:text-5xl font-medium">
          Why Choose <span className="italic text-gradient-cherry dark:text-gradient-gold">Femmora Weddings</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-3xl p-6 hover:shadow-luxury-gold transition-shadow duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-cherry-gradient flex items-center justify-center mb-5 shadow-luxury">
              <feature.icon size={22} className="text-white" />
            </div>
            <h3 className="heading-safe font-heading text-xl font-medium mb-2">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-obsidian/65 dark:text-ivory/65">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}