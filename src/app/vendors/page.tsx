// File: src/app/vendors/page.tsx
import { getFilteredVendors } from '@/lib/mockVendors';
import { CATEGORIES } from '@/lib/constants';
import FilterSidebar from '@/components/vendors/FilterSidebar';
import VendorCard from '@/components/vendors/VendorCard';
import Pagination from '@/components/shared/Pagination';
import { FilterState } from '@/types';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 12;

interface VendorsPageProps {
  searchParams: {
    category?: string;
    province?: string;
    district?: string;
    q?: string;
    tradition?: string;
    subcategory?: string;
    page?: string;
  };
}

export default async function VendorsPage({ searchParams }: VendorsPageProps) {
  const filters: FilterState = {
    category: searchParams.category as any,
    province: searchParams.province,
    district: searchParams.district,
    search: searchParams.q,
    tradition: searchParams.tradition as any,
    subcategory: searchParams.subcategory as any,
  };

  const currentPage = Math.max(1, parseInt(searchParams.page || '1', 10) || 1);
  const { vendors, total } = await getFilteredVendors(filters, currentPage, PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const categoryLabel = filters.category
    ? CATEGORIES.find((c) => c.slug === filters.category)?.name
    : null;

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-10">
        <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-3">
          Directory
        </p>
        <h1 className="heading-safe font-heading text-4xl md:text-5xl font-medium mb-2">
          {categoryLabel || 'All Vendors'}
        </h1>
        <p className="text-sm text-obsidian/50 dark:text-ivory/50">
          {total} vendor{total !== 1 ? 's' : ''} found
          {filters.province ? ` in ${filters.province} Province` : ''}
          {filters.district ? `, ${filters.district}` : ''}
          {filters.tradition ? ` · ${filters.tradition} weddings` : ''}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar />

        <div className="flex-1">
          {vendors.length === 0 ? (
            <div className="text-center py-24 glass rounded-2xl">
              <p className="heading-safe font-heading text-2xl mb-2">No vendors found</p>
              <p className="text-sm text-obsidian/50 dark:text-ivory/50">
                Try adjusting your filters or search terms.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                {vendors.map((vendor, i) => (
                  <VendorCard key={vendor.id} vendor={vendor} index={i} />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}