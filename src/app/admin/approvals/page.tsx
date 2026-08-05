// File: src/app/admin/approvals/page.tsx
import { createClient } from '@/lib/supabase/server';
import { mapDbVendorToVendor } from '@/lib/mockVendors';
import PendingApprovalCard from '@/components/admin/PendingApprovalCard';

export default async function AdminApprovalsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: true });

  const vendors = error || !data ? [] : data.map(mapDbVendorToVendor);

  return (
    <div className="space-y-5">
      <div className="glass rounded-3xl p-6">
        <h2 className="font-heading text-2xl font-medium mb-1">Pending Vendor Approvals</h2>
        <p className="text-sm text-obsidian/50 dark:text-ivory/50">
          {vendors.length} listing{vendors.length !== 1 ? 's' : ''} awaiting review
        </p>
      </div>

      {vendors.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center">
          <p className="text-sm text-obsidian/50 dark:text-ivory/50">
            No pending vendors right now — all caught up.
          </p>
        </div>
      ) : (
        vendors.map((vendor) => <PendingApprovalCard key={vendor.id} vendor={vendor} />)
      )}
    </div>
  );
}