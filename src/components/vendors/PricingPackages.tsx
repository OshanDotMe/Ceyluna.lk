// File: src/components/vendors/PricingPackages.tsx
'use client';

import { useState } from 'react';
import { Check, Tag } from 'lucide-react';
import { PricingPackage, PricingType } from '@/types';
import { PRICING_TYPE_LABELS, formatLKR } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface PricingPackagesProps {
  startingPrice?: number;
  pricingType?: PricingType;
  packages?: PricingPackage[];
}

export default function PricingPackages({ startingPrice, pricingType, packages = [] }: PricingPackagesProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!startingPrice && packages.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
          Pricing information hasn't been added yet — reach out on WhatsApp for a quote.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {startingPrice && (
        <div className="glass rounded-3xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cherry-gradient flex items-center justify-center shrink-0 shadow-luxury">
            <Tag size={20} className="text-white" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 font-semibold mb-1">
              Starting From
            </p>
            <p className="font-heading text-2xl md:text-3xl font-semibold text-gradient-cherry dark:text-gradient-gold">
              {formatLKR(startingPrice)}
              {pricingType && (
                <span className="text-sm font-normal text-obsidian/50 dark:text-ivory/50 ml-2">
                  {PRICING_TYPE_LABELS[pricingType]}
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {packages.length > 0 && (
        <div className="glass rounded-3xl p-2">
          {/* Tab switcher */}
          <div className="flex gap-1 p-1 mb-1">
            {packages.map((pkg, i) => (
              <button
                key={pkg.name}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'flex-1 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors truncate',
                  activeIndex === i
                    ? 'bg-cherry text-white shadow-luxury'
                    : 'text-obsidian/60 dark:text-ivory/60 hover:bg-white/40 dark:hover:bg-white/5'
                )}
              >
                {pkg.name}
              </button>
            ))}
          </div>

          {/* Active package detail */}
          <div className="p-5 md:p-6">
            <div className="flex items-baseline justify-between mb-5 flex-wrap gap-2">
              <h3 className="heading-safe font-heading text-2xl font-medium">
                {packages[activeIndex].name}
              </h3>
              <p className="font-heading text-xl font-semibold text-cherry dark:text-gold">
                {formatLKR(packages[activeIndex].price)}
              </p>
            </div>

            <ul className="space-y-2.5">
              {packages[activeIndex].features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70">
                  <span className="w-5 h-5 rounded-full bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} className="text-cherry dark:text-gold" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}