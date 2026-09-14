// File: src/components/dashboard/PricingPackagesTab.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Save, Loader2, Tag, X } from 'lucide-react';
import { Vendor, PricingPackage, PricingType } from '@/types';
import { PRICING_TYPE_LABELS } from '@/lib/constants';
import { savePricingAction } from '@/app/dashboard/pricing-actions';
import { cn } from '@/lib/utils';

const PRICING_TYPES: PricingType[] = ['starting_package', 'per_event', 'per_day', 'per_hour', 'per_person'];

export default function PricingPackagesTab({ vendor }: { vendor: Vendor }) {
  const [startingPrice, setStartingPrice] = useState(vendor.startingPrice?.toString() || '');
  const [pricingType, setPricingType] = useState<PricingType | ''>(vendor.pricingType || '');
  const [packages, setPackages] = useState<PricingPackage[]>(
    vendor.packages && vendor.packages.length > 0
      ? vendor.packages
      : []
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPackage = () => {
    setPackages((prev) => [...prev, { name: '', price: 0, features: [''] }]);
  };

  const removePackage = (index: number) => {
    setPackages((prev) => prev.filter((_, i) => i !== index));
  };

  const updatePackage = (index: number, field: 'name' | 'price', value: string) => {
    setPackages((prev) =>
      prev.map((pkg, i) =>
        i === index ? { ...pkg, [field]: field === 'price' ? Number(value) || 0 : value } : pkg
      )
    );
  };

  const addFeature = (pkgIndex: number) => {
    setPackages((prev) =>
      prev.map((pkg, i) => (i === pkgIndex ? { ...pkg, features: [...pkg.features, ''] } : pkg))
    );
  };

  const updateFeature = (pkgIndex: number, featureIndex: number, value: string) => {
    setPackages((prev) =>
      prev.map((pkg, i) =>
        i === pkgIndex
          ? { ...pkg, features: pkg.features.map((f, fi) => (fi === featureIndex ? value : f)) }
          : pkg
      )
    );
  };

  const removeFeature = (pkgIndex: number, featureIndex: number) => {
    setPackages((prev) =>
      prev.map((pkg, i) =>
        i === pkgIndex ? { ...pkg, features: pkg.features.filter((_, fi) => fi !== featureIndex) } : pkg
      )
    );
  };

  const handleSave = async () => {
    setError(null);
    setSaving(true);

    const cleanedPackages = packages
      .map((pkg) => ({ ...pkg, features: pkg.features.filter((f) => f.trim()) }))
      .filter((pkg) => pkg.name.trim());

    const result = await savePricingAction(
      vendor.id,
      startingPrice ? Number(startingPrice) : null,
      pricingType || null,
      cleanedPackages
    );

    setSaving(false);

    if (!result.success) {
      setError(result.error || 'Something went wrong.');
      return;
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const fieldClass =
    'w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all';
  const labelClass = 'text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block';

  return (
    <div className="space-y-6">
      {/* Starting price */}
      <div className="glass rounded-3xl p-6 md:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
            <Tag size={18} className="text-cherry dark:text-gold" />
          </div>
          <div>
            <h2 className="heading-safe font-heading text-xl font-medium">Starting Price</h2>
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
              Shown prominently on your profile and directory card.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Starting Price (LKR)</label>
            <input
              type="number"
              min={0}
              value={startingPrice}
              onChange={(e) => setStartingPrice(e.target.value)}
              placeholder="150000"
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Billed As</label>
            <select
              value={pricingType}
              onChange={(e) => setPricingType(e.target.value as PricingType)}
              className={cn(fieldClass, 'cursor-pointer')}
            >
              <option value="">Select an option</option>
              {PRICING_TYPES.map((type) => (
                <option key={type} value={type}>
                  {PRICING_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Package tiers */}
      <div className="glass rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h2 className="heading-safe font-heading text-xl font-medium">Package Tiers</h2>
            <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
              Optional — add Basic, Standard, Premium, or any tiers you offer.
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={addPackage}
            className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
          >
            <Plus size={15} />
            Add Package
          </motion.button>
        </div>

        {packages.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm leading-relaxed text-obsidian/50 dark:text-ivory/50">
              No packages yet — add one to showcase tiered pricing options.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {packages.map((pkg, pkgIndex) => (
                <motion.div
                  key={pkgIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  viewport={{ once: true }}
                  className="rounded-2xl bg-white/35 dark:bg-white/5 border border-white/45 dark:border-white/10 p-5"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={pkg.name}
                        onChange={(e) => updatePackage(pkgIndex, 'name', e.target.value)}
                        placeholder="Package name (e.g. Premium)"
                        className={fieldClass}
                      />
                      <input
                        type="number"
                        min={0}
                        value={pkg.price || ''}
                        onChange={(e) => updatePackage(pkgIndex, 'price', e.target.value)}
                        placeholder="Price (LKR)"
                        className={fieldClass}
                      />
                    </div>
                    <button
                      onClick={() => removePackage(pkgIndex)}
                      aria-label="Remove package"
                      className="w-10 h-10 rounded-xl bg-white/30 dark:bg-white/5 hover:bg-red-500/10 flex items-center justify-center transition-colors shrink-0 group"
                    >
                      <Trash2 size={15} className="text-obsidian/50 dark:text-ivory/50 group-hover:text-red-500" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/45 dark:text-ivory/45 block">
                      Features Included
                    </label>
                    {pkg.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={feature}
                          onChange={(e) => updateFeature(pkgIndex, featureIndex, e.target.value)}
                          placeholder="e.g. Full-day coverage, 2 photographers"
                          className={cn(fieldClass, 'py-2')}
                        />
                        <button
                          onClick={() => removeFeature(pkgIndex, featureIndex)}
                          aria-label="Remove feature"
                          className="w-9 h-9 rounded-lg bg-white/30 dark:bg-white/5 hover:bg-red-500/10 flex items-center justify-center transition-colors shrink-0 group"
                        >
                          <X size={14} className="text-obsidian/40 dark:text-ivory/40 group-hover:text-red-500" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addFeature(pkgIndex)}
                      className="flex items-center gap-1.5 text-xs font-medium text-cherry dark:text-gold hover:underline underline-offset-4 mt-1"
                    >
                      <Plus size={13} />
                      Add feature
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-luxury"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving...' : 'Save Pricing'}
        </motion.button>
        {saved && (
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm text-green-600 dark:text-green-400 font-medium"
          >
            Saved successfully
          </motion.span>
        )}
      </div>
    </div>
  );
}