// File: src/app/forgot-password/page.tsx
import { Mail } from 'lucide-react';
import AuthCard from '@/components/auth/AuthCard';
import { requestPasswordResetAction } from './actions';

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset Your Password"
      subtitle="Enter your email and we'll send you a link to reset your password."
      footerText="Remembered it?"
      footerLinkText="Back to login"
      footerLinkHref="/login"
    >
      <form action={requestPasswordResetAction} className="space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
            Email
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cherry dark:text-gold" />
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-cherry hover:bg-cherry-dark text-white text-sm font-semibold py-3.5 rounded-xl transition-colors shadow-luxury"
        >
          Send Reset Link
        </button>
      </form>
    </AuthCard>
  );
}