// File: src/app/admin/vendors/page.tsx
import { createClient } from '@/lib/supabase/server';
import { mapDbVendorToVendor } from '@/lib/mockVendors';
import AdminVendorRow from '@/components/admin/AdminVendorRow';
import Pagination from '@/components/shared/Pagination';

const PAGE_SIZE = 20;

export default async function AdminVendorsPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const supabase = await createClient();
  const currentPage = Math.max(1, parseInt(searchParams.page || '1', 10) || 1);
  const from = (currentPage - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data, error, count } = await supabase
    .from('vendors')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  const vendors = error || !data ? [] : data.map(mapDbVendorToVendor);
  const totalPages = Math.max(1, Math.ceil((count || 0) / PAGE_SIZE));

  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-6">
        <h2 className="heading-safe font-heading text-2xl font-medium mb-1">Vendor Management</h2>
        <p className="text-sm text-obsidian/50 dark:text-ivory/50">
          {count || 0} total vendor{count !== 1 ? 's' : ''} on the platform
        </p>
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/40 dark:border-white/10 text-left">
                <th className="px-5 py-4 font-medium text-obsidian/50 dark:text-ivory/50 text-xs uppercase tracking-widest">Vendor</th>
                <th className="px-5 py-4 font-medium text-obsidian/50 dark:text-ivory/50 text-xs uppercase tracking-widest">Status</th>
                <th className="px-5 py-4 font-medium text-obsidian/50 dark:text-ivory/50 text-xs uppercase tracking-widest">Featured</th>
                <th className="px-5 py-4 font-medium text-obsidian/50 dark:text-ivory/50 text-xs uppercase tracking-widest">Rating</th>
                <th className="px-5 py-4 font-medium text-obsidian/50 dark:text-ivory/50 text-xs uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <AdminVendorRow key={vendor.id} vendor={vendor} />
              ))}
            </tbody>
          </table>
        </div>
        {vendors.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-obsidian/50 dark:text-ivory/50">No vendors yet.</p>
          </div>
        )}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}