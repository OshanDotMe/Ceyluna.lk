// File: src/app/onboarding/vendor/SubcategorySelector.tsx
'use client';

import { useState } from 'react';
import { EVENT_PHOTOGRAPHY_SUBCATEGORIES } from '@/lib/constants';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function CategoryAndSubcategoryFields() {
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (value: string) => {
    setSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  return (
    <>
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
          Category *
        </label>
        <select
          name="category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none cursor-pointer"
        >
          <option value="" disabled>
            Select a category
          </option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {category === 'event-photography' && (
        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
            Sub-Category (select one or more) *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {EVENT_PHOTOGRAPHY_SUBCATEGORIES.map((sub) => {
              const isSelected = selected.includes(sub);
              return (
                <label
                  key={sub}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium cursor-pointer transition-colors',
                    isSelected
                      ? 'bg-cherry text-white border-cherry'
                      : 'bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10 text-obsidian/70 dark:text-ivory/70'
                  )}
                >
                  <input
                    type="checkbox"
                    name="subcategories"
                    value={sub}
                    checked={isSelected}
                    onChange={() => toggle(sub)}
                    className="sr-only"
                  />
                  {sub}
                </label>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}