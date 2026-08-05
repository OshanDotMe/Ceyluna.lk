// File: src/app/signup/page.tsx
'use client';
export const dynamic = 'force-dynamic';

import { useState, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { User, Mail, Lock, Heart, Store } from 'lucide-react';
import AuthCard from '@/components/auth/AuthCard';
import { signupAction } from './actions';
import { cn } from '@/lib/utils';

export default function SignupPage() {
  const searchParams = useSearchParams();
  const [role, setRole] = useState<'couple' | 'vendor'>(
    (searchParams.get('role') as 'couple' | 'vendor') || 'couple'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Clears any previously shown error whenever the user edits any field
  const clearError = () => {
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); // always clear at the start of a fresh submit attempt

    const formData = new FormData();
    formData.set('fullName', fullName);
    formData.set('email', email);
    formData.set('password', password);
    formData.set('role', role);

    startTransition(async () => {
      const result = await signupAction(formData);
      // If we get a result back at all, it means signup did NOT redirect —
      // i.e. it failed. A successful signup throws via redirect() and never
      // reaches this line.
      if (result && !result.success) {
        setError(result.error || 'Something went wrong. Please try again.');
      }
    });
  };

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Join Ceylon Wedding as a couple planning your big day, or as a vendor."
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkHref="/login"
    >
      {error && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm leading-relaxed text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setRole('couple');
            clearError();
          }}
          className={cn(
            'flex flex-col items-center gap-2 py-4 rounded-2xl border transition-colors',
            role === 'couple'
              ? 'bg-cherry text-white border-cherry'
              : 'bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10 text-obsidian/60 dark:text-ivory/60'
          )}
        >
          <Heart size={20} />
          <span className="text-sm font-medium">I'm a Couple</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setRole('vendor');
            clearError();
          }}
          className={cn(
            'flex flex-col items-center gap-2 py-4 rounded-2xl border transition-colors',
            role === 'vendor'
              ? 'bg-cherry text-white border-cherry'
              : 'bg-white/30 dark:bg-white/5 border-white/40 dark:border-white/10 text-obsidian/60 dark:text-ivory/60'
          )}
        >
          <Store size={20} />
          <span className="text-sm font-medium">I'm a Vendor</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
            Full Name
          </label>
          <div className="relative">
            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cherry dark:text-gold" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearError();
              }}
              placeholder="Amaya Perera"
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
            Email
          </label>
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
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-widest text-obsidian/50 dark:text-ivory/50 mb-2 block">
            Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-cherry dark:text-gold" />
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError();
              }}
              placeholder="At least 8 characters"
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-semibold py-3.5 rounded-xl transition-colors shadow-luxury"
        >
          {isPending ? 'Creating account...' : role === 'vendor' ? 'Create Vendor Account' : 'Create Account'}
        </button>
      </form>
    </AuthCard>
  );
}