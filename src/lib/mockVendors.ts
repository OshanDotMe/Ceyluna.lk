// File: src/lib/mockVendors.ts
import { supabase } from './supabaseClient';
import { Vendor, FilterState } from '@/types';

export async function getFilteredVendors(
  filters: FilterState,
  page: number = 1,
  pageSize: number = 12
): Promise<{ vendors: Vendor[]; total: number }> {
  let query = supabase
    .from('vendors')
    .select('*', { count: 'exact' })
    .eq('status', 'approved');

  if (filters.category) query = query.eq('category', filters.category);
  if (filters.province) query = query.eq('province', filters.province);
  if (filters.district) query = query.eq('district', filters.district);
  if (filters.search) {
    query = query.or(`name.ilike.%${filters.search}%,city.ilike.%${filters.search}%`);
  }
  // Array-overlap: matches any vendor whose cultural_specialization array
  // contains the selected tradition. .contains() maps to Postgres's @>
  // operator, which the GIN index on this column makes efficient.
  if (filters.tradition) {
    query = query.contains('cultural_specialization', [filters.tradition]);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('Error fetching vendors:', error.message);
    return { vendors: [], total: 0 };
  }

  return { vendors: (data || []).map(mapDbVendorToVendor), total: count || 0 };
}

export function mapDbVendorToVendor(row: any): Vendor {
  return {
    id: row.id,
    name: row.name || '',
    slug: row.slug || '',
    category: row.category || '',
    province: row.province || '',
    district: row.district || '',
    city: row.city || '',
    coverPhoto: row.cover_photo || '',
    avatar: row.avatar || '',
    logoUrl: row.logo_url || undefined,
    verified: Boolean(row.verified),
    status: row.status || 'pending',
    featured: Boolean(row.featured),
    rejectionReason: row.rejection_reason || undefined,
    rating: Number(row.rating) || 0,
    reviewCount: Number(row.review_count) || 0,
    whatsappNumber: row.whatsapp_number || '',
    shortDescription: row.short_description || '',
    fullDescription: row.full_description || undefined,
    startingPrice: row.starting_price != null ? Number(row.starting_price) : undefined,
    pricingType: row.pricing_type || undefined,
    packages: Array.isArray(row.packages)
      ? row.packages.map((pkg: any) => ({
          name: pkg?.name || 'Package',
          price: Number(pkg?.price) || 0,
          features: Array.isArray(pkg?.features) ? pkg.features : [],
        }))
      : [],
    culturalSpecialization: Array.isArray(row.cultural_specialization)
      ? row.cultural_specialization
      : [],
    createdAt: row.created_at || new Date().toISOString(),
  };
}