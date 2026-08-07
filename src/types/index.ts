// File: src/types/index.ts

export type UserRole = 'admin' | 'vendor' | 'couple';
export type VendorStatus = 'pending' | 'approved' | 'rejected' | 'suspended';
export type PricingType = 'per_day' | 'per_event' | 'starting_package' | 'per_person' | 'per_hour';

export interface PricingPackage {
  name: string;
  price: number;
  features: string[];
}

export interface Profile {
  id: string;
  email: string;
  fullName?: string;
  role: UserRole;
  createdAt: string;
}

export interface AdminStats {
  totalVendors: number;
  pendingApprovals: number;
  approvedVendors: number;
  featuredVendors: number;
  totalReviews: number;
}

export type CategorySlug =
  | 'photography'
  | 'venues'
  | 'wedding-planners'
  | 'bridal-dressing'
  | 'groom-attire'
  | 'jewelry'
  | 'floral-decor'
  | 'wedding-cakes'
  | 'catering'
  | 'music-dj'
  | 'traditional-dancers'
  | 'light-sound'
  | 'invitations'
  | 'wedding-cars'
  | 'mehendi'
  | 'honeymoon'
  | 'event-photography';

export type EventPhotographySubcategory =
  | 'Baby Photography'
  | 'Food Photography'
  | 'Commercial Photography'
  | 'Real Estate Photography';

export type CulturalTradition = 'Muslim' | 'Tamil' | 'Sinhala' | 'Christian' | 'General';

export interface Category {
  slug: CategorySlug;
  name: string;
  image: string;
  description: string;
}

export interface Province {
  name: string;
  districts: string[];
}

export interface District {
  name: string;
  province: string;
}

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  subcategories?: EventPhotographySubcategory[];
  province: string;
  district: string;
  city: string;
  coverPhoto: string;
  avatar: string;
  logoUrl?: string;
  verified: boolean;
  status: VendorStatus;
  featured: boolean;
  rejectionReason?: string;
  rating: number;
  reviewCount: number;
  whatsappNumber: string;
  shortDescription: string;
  fullDescription?: string;
  startingPrice?: number;
  pricingType?: PricingType;
  packages?: PricingPackage[];
  culturalSpecialization?: CulturalTradition[];
  portfolio?: PortfolioImage[];
  qualifications?: QualificationDoc[];
  createdAt: string;
}

export interface PortfolioImage {
  id: string;
  vendorId: string;
  url: string;
  caption?: string;
  sortOrder: number;
}

export interface QualificationDoc {
  id: string;
  vendorId: string;
  title: string;
  fileUrl?: string;
  uploadedAt: string;
}

export interface Review {
  id: string;
  vendorId: string;
  clientName: string;
  clientUserId?: string;
  rating: number;
  comment: string;
  vendorReply?: string;
  vendorRepliedAt?: string;
  createdAt: string;
}

export interface FilterState {
  category?: CategorySlug;
  province?: string;
  district?: string;
  search?: string;
  tradition?: CulturalTradition;
  subcategory?: EventPhotographySubcategory;
}

export interface BookmarkedVendor {
  vendorId: string;
  bookmarkedAt: string;
}