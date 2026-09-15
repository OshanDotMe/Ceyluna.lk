// File: src/app/vendors/[id]/page.tsx
import Image from 'next/image';
import nextDynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { BadgeCheck, Star, MapPin } from 'lucide-react';
import { getVendorById } from '@/lib/mockVendorDetail';
import { CATEGORIES } from '@/lib/constants';
import { createClient } from '@/lib/supabase/server';
import QualificationsCV from '@/components/vendors/QualificationsCV';
import ReviewSystem from '@/components/vendors/ReviewSystem';
import WriteReviewForm from '@/components/vendors/WriteReviewForm';
import CustomWhatsAppButton from '@/components/vendors/CustomWhatsAppButton';
import PricingPackages from '@/components/vendors/PricingPackages';
import CulturalBadge from '@/components/vendors/CulturalBadge';
import { Metadata } from 'next';

const PortfolioLightbox = nextDynamic(() => import('@/components/vendors/PortfolioLightbox'), {
  loading: () => (
    <div className="glass rounded-3xl h-64 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-cherry/30 dark:border-gold/30 border-t-cherry dark:border-t-gold rounded-full animate-spin" />
    </div>
  ),
});

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const vendor = await getVendorById(params.id);

  if (!vendor) return { title: 'Vendor Not Found' };

  return {
    title: `${vendor.name} - Wedding Vendor in ${vendor.city}`,
    description: vendor.shortDescription?.slice(0, 160) || 'Find top wedding vendors on Ceyluna.',
    openGraph: {
      images: [vendor.logoUrl || '/default-og.jpg'],
    },
  };
}

export const dynamic = 'force-dynamic';

export default async function VendorProfilePage({ params }: { params: { id: string } }) {
  const vendor = await getVendorById(params.id);
  if (!vendor) notFound();

  const categoryName = CATEGORIES.find((c) => c.slug === vendor.category)?.name;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userRole: string | null = null;
  if (user) {
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
    userRole = profile?.role || null;
  }

  const alreadyReviewed = user
    ? vendor.reviews.some((r) => (r as any).clientUserId === user.id)
    : false;

  return (
    <div className="pb-24">
      <div className="relative h-[45vh] md:h-[55vh] w-full">
        <Image src={vendor.coverPhoto} alt={vendor.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="glass-strong relative -mt-20 md:-mt-24 rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row md:items-end gap-6 mb-10">
          <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-white/60 dark:border-white/10 shadow-luxury-lg bg-cherry/5 dark:bg-gold/5">
              <Image src={vendor.avatar} alt={vendor.name} fill sizes="160px" className="object-cover" />
            </div>

            {vendor.logoUrl && (
              <div className="absolute -bottom-3 -right-3 w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-[3px] border-white dark:border-obsidianLight shadow-luxury bg-white dark:bg-obsidianLight z-10">
                <Image src={vendor.logoUrl} alt={`${vendor.name} logo`} fill sizes="64px" className="object-cover" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h1 className="heading-safe font-heading text-3xl md:text-4xl font-medium truncate max-w-full">
                {vendor.name}
              </h1>
              {vendor.verified && (
                <span className="flex items-center gap-1 bg-cherry/12 dark:bg-gold/15 text-cherry dark:text-gold text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                  <BadgeCheck size={13} />
                  Verified
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-obsidian/65 dark:text-ivory/65">
              <span className="px-2.5 py-0.5 rounded-full bg-white/40 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-xs font-medium whitespace-nowrap">
                {categoryName}
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <MapPin size={14} className="shrink-0" />
                {vendor.city}, {vendor.district}
              </span>
              <span className="flex items-center gap-1 text-gold font-semibold whitespace-nowrap">
                <Star size={14} fill="currentColor" />
                {vendor.rating} ({vendor.reviewCount} reviews)
              </span>
            </div>

            {/* Cultural Specialization Badges */}
            {vendor.culturalSpecialization && vendor.culturalSpecialization.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {vendor.culturalSpecialization.map((tradition) => (
                  <CulturalBadge key={tradition} tradition={tradition} size="md" />
                ))}
              </div>
            )}
            {vendor.category === 'event-photography' && vendor.subcategories && vendor.subcategories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {vendor.subcategories.map((sub) => (
                  <span
                    key={sub}
                    className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cherry/10 dark:bg-gold/10 text-cherry dark:text-gold whitespace-nowrap"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <CustomWhatsAppButton
              vendorName={vendor.name}
              whatsappNumber={vendor.whatsappNumber}
              category={vendor.category}
              city={vendor.city}
            />
          </div>
        </div>

        <section className="glass rounded-3xl p-6 md:p-8 mb-10">
          <h2 className="heading-safe font-heading text-2xl font-medium mb-4">About</h2>
          <p className="text-sm md:text-base leading-relaxed text-obsidian/70 dark:text-ivory/70 max-w-3xl">
            {vendor.fullDescription}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="heading-safe font-heading text-2xl font-medium mb-4">Pricing & Packages</h2>
          <PricingPackages
            startingPrice={vendor.startingPrice}
            pricingType={vendor.pricingType}
            packages={vendor.packages}
          />
        </section>

        <section className="mb-10">
          <h2 className="heading-safe font-heading text-2xl font-medium mb-4">Portfolio</h2>
          <PortfolioLightbox images={vendor.portfolio} />
        </section>

        <section className="mb-10">
          <h2 className="heading-safe font-heading text-2xl font-medium mb-4">Qualifications & Credentials</h2>
          <QualificationsCV docs={vendor.qualifications} />
        </section>

        <section>
          <h2 className="heading-safe font-heading text-2xl font-medium mb-4">Client Reviews</h2>
          <div className="mb-6">
            <WriteReviewForm
              vendorId={vendor.id}
              isLoggedIn={!!user}
              userRole={userRole}
              alreadyReviewed={alreadyReviewed}
            />
          </div>
          <ReviewSystem reviews={vendor.reviews} averageRating={vendor.rating} />
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 glass-strong rounded-none md:hidden z-40">
        <CustomWhatsAppButton
          vendorName={vendor.name}
          whatsappNumber={vendor.whatsappNumber}
          category={vendor.category}
          city={vendor.city}
          fullWidth
        />
      </div>
    </div>
  );
}