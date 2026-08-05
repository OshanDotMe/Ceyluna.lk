// File: src/app/favorites/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { getFavoriteVendors } from '@/lib/favorites';
import VendorCard from '@/components/vendors/VendorCard';
import { Vendor } from '@/types';

export default function FavoritesPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFavoriteVendors()
      .then(setVendors)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-10">
        <p className="uppercase tracking-[0.3em] text-xs text-cherry dark:text-gold font-medium mb-3">
          Your Selection
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-medium">
          Saved <span className="italic text-gradient-cherry dark:text-gradient-gold">Vendors</span>
        </h1>
      </div>

      {loading ? (
        <div className="glass rounded-3xl p-24 text-center">
          <p className="text-sm text-obsidian/50 dark:text-ivory/50">Loading your favorites...</p>
        </div>
      ) : vendors.length === 0 ? (
        <div className="glass rounded-3xl p-24 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center">
            <Heart size={26} className="text-cherry dark:text-gold" />
          </div>
          <p className="font-heading text-2xl mb-2">No favorites yet</p>
          <p className="text-sm text-obsidian/50 dark:text-ivory/50">
            Tap the heart icon on any vendor to save them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {vendors.map((vendor, i) => (
            <VendorCard key={vendor.id} vendor={vendor} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}