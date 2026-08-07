'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES,
  PROVINCES,
  CULTURAL_TRADITIONS,
  EVENT_PHOTOGRAPHY_SUBCATEGORIES,
} from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [province, setProvince] = useState(searchParams.get('province') || '');
  const [district, setDistrict] = useState(searchParams.get('district') || '');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [tradition, setTradition] = useState(searchParams.get('tradition') || '');
  const [subcategory, setSubcategory] = useState(searchParams.get('subcategory') || '');

  const [categoryOpen, setCategoryOpen] = useState(true);
  const [locationOpen, setLocationOpen] = useState(true);
  const [traditionOpen, setTraditionOpen] = useState(true);

  const availableDistricts = province
    ? PROVINCES.find((p) => p.name === province)?.districts || []
    : PROVINCES.flatMap((p) => p.districts);

  useEffect(() => {
    if (province && district) {
      const valid = PROVINCES.find((p) => p.name === province)?.districts.includes(district);
      if (!valid) setDistrict('');
    }
  }, [province]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (category !== 'event-photography' && subcategory) {
      setSubcategory('');
    }
  }, [category]); // eslint-disable-line react-hooks/exhaustive-deps

  const applyFilters = (
    overrides?: Partial<{ category: string; province: string; district: string; q: string; tradition: string; subcategory: string }>
  ) => {
    const next = {
      category: overrides?.category ?? category,
      province: overrides?.province ?? province,
      district: overrides?.district ?? district,
      q: overrides?.q ?? search,
      tradition: overrides?.tradition ?? tradition,
      subcategory: overrides?.subcategory ?? subcategory,
    };
    const params = new URLSearchParams();
    if (next.category) params.set('category', next.category);
    if (next.province) params.set('province', next.province);
    if (next.district) params.set('district', next.district);
    if (next.q) params.set('q', next.q);
    if (next.tradition) params.set('tradition', next.tradition);
    if (next.subcategory) params.set('subcategory', next.subcategory);
    router.push(`${pathname}?${params.toString()}`);
    setMobileOpen(false);
  };

  const clearAll = () => {
    setCategory('');
    setProvince('');
    setDistrict('');
    setSearch('');
    setTradition('');
    setSubcategory('');
    router.push(pathname);
    setMobileOpen(false);
  };

  const activeCount = [category, province, district, search, tradition, subcategory].filter(Boolean).length;

  const content = (
    <div className="space-y-6">
      <div>
        <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
          Search
        </label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
          placeholder="City or vendor name..."
          className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 transition-colors"
        />
      </div>

      {/* Category */}
      <div>
        <button
          onClick={() => setCategoryOpen(!categoryOpen)}
          className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-3"
        >
          Category
          <ChevronDown size={14} className={cn('transition-transform', categoryOpen && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {categoryOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 max-h-64 overflow-y-auto scrollbar-hide pr-1">
                <label className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={category === ''}
                    onChange={() => {
                      setCategory('');
                      applyFilters({ category: '' });
                    }}
                    className="accent-cherry"
                  />
                  All Categories
                </label>
                {CATEGORIES.map((cat) => (
                  <label key={cat.slug} className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={category === cat.slug}
                      onChange={() => {
                        setCategory(cat.slug);
                        applyFilters({ category: cat.slug });
                      }}
                      className="accent-cherry"
                    />
                    {cat.name}
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Photography Subcategory (Shown only when Event Photography is selected) */}
      {category === 'event-photography' && (
        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-3 block">
            Photography Type
          </label>
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
              <input
                type="radio"
                name="subcategory"
                checked={subcategory === ''}
                onChange={() => {
                  setSubcategory('');
                  applyFilters({ subcategory: '' });
                }}
                className="accent-cherry"
              />
              All Types
            </label>
            {EVENT_PHOTOGRAPHY_SUBCATEGORIES.map((sub) => (
              <label key={sub} className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="subcategory"
                  checked={subcategory === sub}
                  onChange={() => {
                    setSubcategory(sub);
                    applyFilters({ subcategory: sub });
                  }}
                  className="accent-cherry"
                />
                {sub}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Wedding Type / Tradition */}
      <div>
        <button
          onClick={() => setTraditionOpen(!traditionOpen)}
          className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-3"
        >
          Wedding Type / Tradition
          <ChevronDown size={14} className={cn('transition-transform', traditionOpen && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {traditionOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1">
                <label className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="tradition"
                    checked={tradition === ''}
                    onChange={() => {
                      setTradition('');
                      applyFilters({ tradition: '' });
                    }}
                    className="accent-cherry"
                  />
                  All Traditions
                </label>
                {CULTURAL_TRADITIONS.map((t) => (
                  <label key={t.value} className="flex items-center gap-2 text-sm py-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="tradition"
                      checked={tradition === t.value}
                      onChange={() => {
                        setTradition(t.value);
                        applyFilters({ tradition: t.value });
                      }}
                      className="accent-cherry"
                    />
                    {t.label}
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Location */}
      <div>
        <button
          onClick={() => setLocationOpen(!locationOpen)}
          className="flex items-center justify-between w-full text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-3"
        >
          Location
          <ChevronDown size={14} className={cn('transition-transform', locationOpen && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {locationOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-3"
            >
              <select
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  applyFilters({ province: e.target.value, district: '' });
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none cursor-pointer"
              >
                <option value="">All Provinces</option>
                {PROVINCES.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  applyFilters({ district: e.target.value });
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none cursor-pointer"
              >
                <option value="">All Districts</option>
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          onClick={() => applyFilters()}
          className="flex-1 bg-cherry hover:bg-cherry-dark text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
        >
          Apply Filters
        </button>
        {activeCount > 0 && (
          <button
            onClick={clearAll}
            className="px-4 py-2.5 rounded-xl border border-white/50 dark:border-white/10 text-sm font-medium hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setMobileOpen(true)}
          className="glass flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium"
        >
          <SlidersHorizontal size={15} />
          Filters
          {activeCount > 0 && (
            <span className="bg-cherry text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      <aside className="hidden lg:block w-72 shrink-0 sticky top-24 self-start">
        <div className="glass rounded-3xl p-6">{content}</div>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-obsidian/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="glass-strong fixed top-0 left-0 bottom-0 w-[85%] max-w-sm z-50 lg:hidden overflow-y-auto rounded-none"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="heading-safe font-heading text-xl font-medium">Filters</h3>
                  <button onClick={() => setMobileOpen(false)}>
                    <X size={20} />
                  </button>
                </div>
                {content}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}