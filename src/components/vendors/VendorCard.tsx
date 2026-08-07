// File: src/components/vendors/VendorCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, BadgeCheck, MapPin, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Vendor } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { getFavoriteIds, toggleFavorite } from '@/lib/favorites';
import { formatLKR } from '@/lib/constants';
import CulturalBadge from './CulturalBadge';

export default function VendorCard({ vendor, index = 0 }: { vendor: Vendor; index?: number }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const categoryName = CATEGORIES.find((c) => c.slug === vendor.category)?.name;

  useEffect(() => {
    getFavoriteIds().then((ids) => setIsFavorited(ids.includes(vendor.id)));
  }, [vendor.id]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !isFavorited;
    setIsFavorited(next);
    await toggleFavorite(vendor.id, isFavorited);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
    >
      {/* No overflow-hidden here anymore — the logo badge needs to bleed
          past the image's bottom edge without being clipped by the card itself */}
      <Link
        href={`/vendors/${vendor.id}`}
        className="glass group block rounded-3xl hover:shadow-luxury-gold transition-shadow duration-300"
      >
        {/* overflow-hidden lives on the image wrapper only, so it clips the
            photo/gradient/hover-zoom but nothing that overlaps outside it */}
        <div className="relative h-52 overflow-hidden bg-cherry/5 dark:bg-gold/5">
          {vendor.coverPhoto ? (
            <Image
              src={vendor.coverPhoto}
              alt={vendor.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-heading text-3xl text-cherry/20 dark:text-gold/20">
                {vendor.name.charAt(0)}
              </span>
            </div>
          )}

          <div className="absolute top-3 left-3 flex items-center gap-2 max-w-[calc(100%-3.5rem)]">
            {vendor.verified && (
              <div className="flex items-center gap-1 bg-white/85 dark:bg-obsidian/75 backdrop-blur-md border border-white/50 dark:border-white/10 px-2.5 py-1 rounded-full text-xs font-semibold text-cherry dark:text-gold whitespace-nowrap">
                <BadgeCheck size={13} className="shrink-0" />
                Verified
              </div>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleToggle}
            aria-label="Toggle favorite"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 dark:bg-obsidian/75 backdrop-blur-md border border-white/50 dark:border-white/10 flex items-center justify-center transition-transform hover:scale-110"
          >
            <Heart
              size={15}
              className={cn(
                'transition-colors',
                isFavorited ? 'fill-cherry text-cherry' : 'text-obsidian/60 dark:text-ivory/60'
              )}
            />
          </motion.button>

          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-block max-w-full truncate bg-obsidian/70 backdrop-blur-md border border-white/10 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {categoryName}
            </span>
          </div>
        </div>

        {/* Logo badge — now a sibling of the image wrapper, not a child of it.
            Since the outer Link has no overflow-hidden, this can freely
            overlap from the image into the content area below without clipping. */}
        {vendor.logoUrl && (
          <div className="relative px-5">
            <div className="absolute -top-7 right-4 w-14 h-14 rounded-full overflow-hidden border-[3px] border-white dark:border-obsidianLight shadow-luxury bg-white dark:bg-obsidianLight z-10">
              <Image src={vendor.logoUrl} alt={`${vendor.name} logo`} fill sizes="56px" className="object-cover" />
            </div>
          </div>
        )}

        <div className={cn('p-5 rounded-b-3xl', vendor.logoUrl && 'pt-6')}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-heading text-xl font-medium leading-snug min-w-0 truncate">
              {vendor.name}
            </h3>
            <div className="flex items-center gap-1 text-xs font-semibold text-gold shrink-0 pt-0.5">
              <Star size={13} fill="currentColor" />
              {vendor.rating}
              <span className="text-obsidian/40 dark:text-ivory/40 font-normal">
                ({vendor.reviewCount})
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-obsidian/65 dark:text-ivory/65 mb-3 line-clamp-2">
            {vendor.shortDescription}
          </p>
          {vendor.culturalSpecialization && vendor.culturalSpecialization.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {vendor.culturalSpecialization.slice(0, 2).map((tradition) => (
                <CulturalBadge key={tradition} tradition={tradition} size="sm" />
              ))}
              {vendor.culturalSpecialization.length > 2 && (
                <span className="text-[10px] text-obsidian/40 dark:text-ivory/40 self-center">
                  +{vendor.culturalSpecialization.length - 2}
                </span>
              )}
            </div>
          )}
          {vendor.category === 'event-photography' && vendor.subcategories && vendor.subcategories.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {vendor.subcategories.map((sub) => (
                <span
                  key={sub}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cherry/10 dark:bg-gold/10 text-cherry dark:text-gold whitespace-nowrap"
                >
                  {sub}
                </span>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-obsidian/55 dark:text-ivory/55 truncate min-w-0">
              <MapPin size={12} className="shrink-0" />
              <span className="truncate">
                {vendor.city}, {vendor.district}
              </span>
            </div>
            {vendor.startingPrice && (
              <span className="shrink-0 bg-cherry/10 dark:bg-gold/10 text-cherry dark:text-gold text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
                From {formatLKR(vendor.startingPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}