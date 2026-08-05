// File: src/app/onboarding/vendor/success/page.tsx
import Link from 'next/link';
import { CheckCircle2, Clock } from 'lucide-react';

export default function VendorOnboardingSuccessPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cherry/10 dark:bg-cherry/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold/10 dark:bg-gold/20 rounded-full blur-[120px]" />
      </div>

      <div className="glass max-w-lg w-full rounded-3xl p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-cherry-gradient flex items-center justify-center shadow-luxury">
          <CheckCircle2 size={28} className="text-white" />
        </div>
        <h1 className="font-heading text-3xl font-medium mb-3">Submitted for Review</h1>
        <p className="text-sm text-obsidian/60 dark:text-ivory/60 mb-8 leading-relaxed">
          Thank you for listing your business on MyWed. Our team is reviewing
          your submission and will notify you once it's approved — this
          usually takes 24-48 hours.
        </p>

        <div className="flex items-center justify-center gap-2 text-xs text-obsidian/50 dark:text-ivory/50 mb-8 bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10 rounded-xl py-3 px-4">
          <Clock size={14} className="text-gold" />
          Status: Pending Approval
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center bg-cherry hover:bg-cherry-dark text-white text-sm font-medium px-8 py-3 rounded-xl transition-colors shadow-luxury"
        >
          Go to Dashboard
        </Link>
      </div>
    </section>
  );
}