// File: src/components/landing/FeaturedVendors.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Star, BadgeCheck, MapPin, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { mapDbVendorToVendor } from '@/lib/mockVendors';
import { cn } from '@/lib/utils';
import { formatLKR } from '@/lib/constants';

export default async function FeaturedVendors() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('status', 'approved')
    .eq('featured', true)
    .order('created_at', { ascending: false })
    .limit(3);

  const vendors = error || !data ? [] : data.map(mapDbVendorToVendor);

  if (vendors.length === 0) return null;

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-2">
            Handpicked
          </p>
          <h2 className="heading-safe font-heading text-4xl md:text-5xl font-medium">
            Featured <span className="italic text-gradient-cherry dark:text-gradient-gold">Vendors</span>
          </h2>
        </div>
        <Link
          href="/vendors"
          prefetch={false}
          className="flex items-center gap-1 text-sm font-semibold text-cherry dark:text-gold hover:underline underline-offset-4 whitespace-nowrap"
        >
          View All Vendors <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <Link
            key={vendor.id}
            href={`/vendors/${vendor.id}`}
            prefetch={false}
            className="bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-white/10 rounded-3xl hover:shadow-luxury-gold hover:-translate-y-1 transition-transform transition-shadow duration-300 transform-gpu block group"
          >
            <div className="relative h-52 overflow-hidden rounded-t-3xl bg-cherry/5 dark:bg-gold/5">
              {vendor.coverPhoto ? (
                <Image
                  src={vendor.coverPhoto}
                  alt={vendor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 transform-gpu"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-heading text-3xl text-cherry/20 dark:text-gold/20">
                    {vendor.name.charAt(0)}
                  </span>
                </div>
              )}
              {vendor.verified && (
                <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/95 dark:bg-obsidian/90 border border-white/50 dark:border-white/10 px-2.5 py-1 rounded-full text-xs font-semibold text-cherry dark:text-gold whitespace-nowrap shadow-sm">
                  <BadgeCheck size={13} className="shrink-0" />
                  Verified
                </div>
              )}
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-gold/95 px-2.5 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap shadow-sm">
                ✦ Featured
              </div>
            </div>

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
                <div className="flex items-center gap-1 text-xs font-semibold text-gold shrink-0 pt-0.5 whitespace-nowrap">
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
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs text-obsidian/55 dark:text-ivory/55 truncate min-w-0">
                  <MapPin size={12} className="shrink-0" />
                  <span className="truncate">
                    {vendor.city}, {vendor.district}
                  </span>
                </div>
                <span className="shrink-0 bg-gold hover:bg-gold-dark text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap">
                  {vendor.startingPrice ? `From ${formatLKR(vendor.startingPrice)}` : 'Inquire →'}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}