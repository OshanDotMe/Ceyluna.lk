// File: src/app/login/page.tsx
'use client';
export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock } from 'lucide-react';
import AuthCard from '@/components/auth/AuthCard';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';
  const message = searchParams.get('message');
  const roleParam = searchParams.get('role');
  const signupHref = roleParam ? `/signup?role=${roleParam}` : '/signup';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const clearError = () => {
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const supabase = createClient();

    // Signing in via the browser client — not a Server Action — is what
    // makes onAuthStateChange fire immediately in components like the
    // Navbar. A server-only sign-in sets the cookie but never tells the
    // client-side Supabase instance a session now exists, which is why
    // the dashboard/admin icons only appeared after a manual refresh.
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setSubmitting(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  };

  const fieldClass =
    'w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all';
  const labelClass = 'text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block';

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Log in to manage your profile or find your perfect vendors."
      footerText="Don't have an account?"
      footerLinkText="Sign up"
      footerLinkHref={signupHref}
    >
      {message && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-sm leading-relaxed text-green-700 dark:text-green-400">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm leading-relaxed text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cherry dark:text-gold" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError();
              }}
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cherry dark:text-gold" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError();
              }}
              placeholder="••••••••"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="flex justify-end -mt-2">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-cherry dark:text-gold hover:underline underline-offset-4"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold py-3.5 rounded-xl transition-colors shadow-luxury"
        >
          {submitting ? 'Logging in...' : 'Log In'}
        </button>
      </form>
    </AuthCard>
  );
}