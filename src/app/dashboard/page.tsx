// File: src/app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { Clock, XCircle, Ban } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { mapDbVendorToVendor } from '@/lib/mockVendors';
import DashboardTabs from '@/components/dashboard/DashboardTabs';

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?redirect=/dashboard');

  const { data: vendorRow } = await supabase
    .from('vendors')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!vendorRow) redirect('/onboarding/vendor');

  const vendor = mapDbVendorToVendor(vendorRow);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-8">
        <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-3">
          Vendor Dashboard
        </p>
        <h1 className="heading-safe font-heading text-4xl md:text-5xl font-medium">
          Manage Your <span className="italic text-gradient-cherry dark:text-gradient-gold">Profile</span>
        </h1>
      </div>

      {vendor.status === 'pending' && (
        <div className="glass rounded-2xl p-4 mb-8 flex items-start gap-3 border-l-4 border-l-gold">
          <Clock size={18} className="text-gold shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">
            Your listing is <strong>pending approval</strong>. It won't appear in public search until an admin reviews it.
          </p>
        </div>
      )}
      {vendor.status === 'rejected' && (
        <div className="glass rounded-2xl p-4 mb-8 flex items-start gap-3 border-l-4 border-l-red-500">
          <XCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed">
            <p><strong>Your listing was rejected.</strong></p>
            {vendor.rejectionReason && (
              <p className="text-obsidian/65 dark:text-ivory/65 mt-1">Reason: {vendor.rejectionReason}</p>
            )}
          </div>
        </div>
      )}
      {vendor.status === 'suspended' && (
        <div className="glass rounded-2xl p-4 mb-8 flex items-start gap-3 border-l-4 border-l-red-500">
          <Ban size={18} className="text-red-500 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">
            Your listing has been <strong>suspended</strong> and is not visible to the public. Contact support for details.
          </p>
        </div>
      )}

      <DashboardTabs vendor={vendor} />
    </div>
  );
}