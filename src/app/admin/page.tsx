// File: src/app/admin/page.tsx
import { Store, Clock, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { AdminStats } from '@/types';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.from('admin_stats').select('*').single();

  const stats: AdminStats = error || !data
    ? { totalVendors: 0, pendingApprovals: 0, approvedVendors: 0, featuredVendors: 0, totalReviews: 0 }
    : {
        totalVendors: data.total_vendors,
        pendingApprovals: data.pending_approvals,
        approvedVendors: data.approved_vendors,
        featuredVendors: data.featured_vendors,
        totalReviews: data.total_reviews,
      };

  const cards = [
    { label: 'Total Vendors', value: stats.totalVendors, icon: Store, color: 'text-cherry dark:text-gold' },
    { label: 'Pending Approvals', value: stats.pendingApprovals, icon: Clock, color: 'text-gold' },
    { label: 'Approved Vendors', value: stats.approvedVendors, icon: CheckCircle2, color: 'text-green-600 dark:text-green-400' },
    { label: 'Featured Vendors', value: stats.featuredVendors, icon: Sparkles, color: 'text-cherry dark:text-gold' },
    { label: 'Total Reviews', value: stats.totalReviews, icon: MessageSquare, color: 'text-obsidian/60 dark:text-ivory/60' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="glass rounded-3xl p-6 hover:shadow-luxury-gold transition-shadow duration-300"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-11 h-11 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center">
                <card.icon size={20} className={card.color} />
              </div>
            </div>
            <p className="font-heading text-4xl font-semibold mb-1 leading-none">{card.value}</p>
            <p className="text-sm text-obsidian/55 dark:text-ivory/55">{card.label}</p>
          </div>
        ))}
      </div>

      {stats.pendingApprovals > 0 && (
        <div className="glass rounded-3xl p-6 flex items-center justify-between flex-wrap gap-4 border-l-4 border-l-gold">
          <div className="flex items-center gap-3">
            <Clock size={20} className="text-gold shrink-0" />
            <p className="text-sm leading-relaxed">
              You have <strong>{stats.pendingApprovals}</strong> vendor
              {stats.pendingApprovals !== 1 ? 's' : ''} waiting for review.
            </p>
          </div>
          <a
            href="/admin/approvals"
            className="bg-cherry hover:bg-cherry-dark text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shrink-0"
          >
            Review Now
          </a>
        </div>
      )}
    </div>
  );
}