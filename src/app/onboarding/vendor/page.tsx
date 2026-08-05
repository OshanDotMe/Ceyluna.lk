// File: src/app/onboarding/vendor/page.tsx
import { redirect } from 'next/navigation';
import { Store } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { CATEGORIES, PROVINCES } from '@/lib/constants';
import { createVendorAction } from './actions';

export default async function VendorOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?redirect=/onboarding/vendor');
  }

  // If this vendor already has a listing, send them straight to their dashboard
  const { data: existingVendor } = await supabase
    .from('vendors')
    .select('id, status')
    .eq('user_id', user.id)
    .maybeSingle();

  if (existingVendor) {
    redirect('/dashboard');
  }

  return (
    <section className="relative min-h-screen px-6 py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cherry/10 dark:bg-cherry/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold/10 dark:bg-gold/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-cherry-gradient flex items-center justify-center shadow-luxury">
            <Store size={26} className="text-white" />
          </div>
          <p className="uppercase tracking-[0.3em] text-xs text-cherry dark:text-gold font-medium mb-3">
            Vendor Onboarding
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-medium mb-3">
            List Your Business
          </h1>
          <p className="text-sm text-obsidian/60 dark:text-ivory/60 max-w-md mx-auto">
            Tell us about your business. Once submitted, our team will review
            your listing before it goes live — usually within 24-48 hours.
          </p>
        </div>

        <div className="glass rounded-3xl p-6 md:p-10">
          {params.error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-700 dark:text-red-400">
              {params.error}
            </div>
          )}

          <form action={createVendorAction} className="space-y-5">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                Business Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Amaya Photography Studio"
                className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                  Category *
                </label>
                <select
                  name="category"
                  required
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                  WhatsApp Number *
                </label>
                <input
                  type="text"
                  name="whatsappNumber"
                  required
                  placeholder="94771234567"
                  className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                  Province *
                </label>
                <select
                  name="province"
                  required
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a province
                  </option>
                  {PROVINCES.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                  District *
                </label>
                <input
                  type="text"
                  name="district"
                  required
                  placeholder="e.g. Colombo"
                  className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                City *
              </label>
              <input
                type="text"
                name="city"
                required
                placeholder="e.g. Colombo 07"
                className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                Short Description *
              </label>
              <input
                type="text"
                name="shortDescription"
                required
                maxLength={100}
                placeholder="One sentence that captures what you do"
                className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
                Full Description
              </label>
              <textarea
                name="fullDescription"
                rows={5}
                placeholder="Tell couples more about your experience, style, and what makes your business special..."
                className="w-full px-4 py-3 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-cherry hover:bg-cherry-dark text-white text-sm font-medium py-3.5 rounded-xl transition-colors shadow-luxury"
              >
                Submit for Review
              </button>
              <p className="text-xs text-obsidian/40 dark:text-ivory/40 text-center mt-3">
                You can add your logo, cover photo, and portfolio after your listing is approved.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}