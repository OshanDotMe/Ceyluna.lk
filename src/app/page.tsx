// File: src/app/page.tsx
import HeroSection from '@/components/landing/HeroSection';
import CategoryGrid from '@/components/landing/CategoryGrid';
import FeaturedVendors from '@/components/landing/FeaturedVendors';
import HowItWorks from '@/components/landing/HowItWorks';
import WhyChooseMyWed from '@/components/landing/WhyChooseMyWed';
import VendorBanner from '@/components/landing/VendorBanner';
import TrustBadges from '@/components/landing/TrustBadges';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <FeaturedVendors />
      <HowItWorks />
      <WhyChooseMyWed />
      <VendorBanner />
      <TrustBadges />
    </>
  );
}