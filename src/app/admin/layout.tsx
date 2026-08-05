// File: src/app/admin/layout.tsx
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LayoutDashboard, Clock, Store } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

const ADMIN_NAV = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Pending Approvals', href: '/admin/approvals', icon: Clock },
  { label: 'Vendor Management', href: '/admin/vendors', icon: Store },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?redirect=/admin');

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') redirect('/');

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-8">
        <p className="uppercase tracking-[0.3em] text-xs text-cherry dark:text-gold font-medium mb-3">
          Admin Panel
        </p>
        <h1 className="font-heading text-4xl md:text-5xl font-medium">
          Platform <span className="italic text-gradient-cherry dark:text-gradient-gold">Control</span>
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="glass rounded-3xl p-3 lg:p-4 lg:w-64 shrink-0 h-fit lg:sticky lg:top-24">
          <div className="flex lg:flex-col gap-2 overflow-x-auto scrollbar-hide">
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-medium whitespace-nowrap
                           text-obsidian/60 dark:text-ivory/60 hover:bg-white/30 dark:hover:bg-white/5
                           hover:text-cherry dark:hover:text-gold transition-colors shrink-0 lg:w-full"
              >
                <item.icon size={17} />
                {item.label}
              </Link>
            ))}
          </div>
        </aside>

        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}