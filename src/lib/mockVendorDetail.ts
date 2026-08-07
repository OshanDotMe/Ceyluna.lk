import { supabase } from './supabaseClient';
import { 
  PortfolioImage, 
  QualificationDoc, 
  Review, 
  VendorStatus, 
  PricingType, 
  PricingPackage, 
  CulturalTradition, 
  EventPhotographySubcategory 
} from '@/types';
import { mapDbVendorToVendor } from './mockVendors';

export interface VendorDetail {
  id: string;
  name: string;
  slug: string;
  category: any;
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
  createdAt: string;
  portfolio: PortfolioImage[];
  qualifications: QualificationDoc[];
  reviews: Review[];
}

export async function getVendorById(id: string): Promise<VendorDetail | null> {
  const { data: vendorRow, error: vendorError } = await supabase
    .from('vendors')
    .select('*')
    .eq('id', id)
    .single();

  if (vendorError || !vendorRow) {
    if (vendorError) console.error('Error fetching vendor:', vendorError.message);
    return null;
  }

  const [{ data: portfolioRows }, { data: qualificationRows }, { data: reviewRows }] =
    await Promise.all([
      supabase.from('portfolio').select('*').eq('vendor_id', id).order('sort_order', { ascending: true }),
      supabase.from('qualifications').select('*').eq('vendor_id', id).order('uploaded_at', { ascending: false }),
      supabase.from('reviews').select('*').eq('vendor_id', id).order('created_at', { ascending: false }),
    ]);

  const vendor = mapDbVendorToVendor(vendorRow);

  return {
    ...vendor,
    portfolio: (portfolioRows || []).map((p: any) => ({
      id: p.id,
      vendorId: p.vendor_id,
      url: p.url,
      caption: p.caption,
      sortOrder: p.sort_order,
    })),
    qualifications: (qualificationRows || []).map((q: any) => ({
      id: q.id,
      vendorId: q.vendor_id,
      title: q.title,
      fileUrl: q.file_url || undefined,
      uploadedAt: q.uploaded_at,
    })),
    reviews: (reviewRows || []).map((r: any) => ({
      id: r.id,
      vendorId: r.vendor_id,
      clientName: r.client_name,
      clientUserId: r.client_user_id,
      rating: r.rating,
      comment: r.comment,
      vendorReply: r.vendor_reply,
      vendorRepliedAt: r.vendor_replied_at,
      createdAt: r.created_at,
    })),
  };
}