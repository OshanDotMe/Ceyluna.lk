// File: src/app/signup/page.tsx
import { Suspense } from 'react';
import Link from 'next/link';
import SignupForm from './SignupForm';

function SignupFormFallback() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="h-20 rounded-2xl bg-white/30 dark:bg-white/5" />
        <div className="h-20 rounded-2xl bg-white/30 dark:bg-white/5" />
      </div>
      <div className="h-12 rounded-xl bg-white/30 dark:bg-white/5" />
      <div className="h-12 rounded-xl bg-white/30 dark:bg-white/5" />
      <div className="h-12 rounded-xl bg-white/30 dark:bg-white/5" />
      <div className="h-12 rounded-xl bg-cherry/20" />
    </div>
  );
}

export default function SignupPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-ivory dark:bg-obsidian">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cherry/10 dark:bg-cherry/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold/10 dark:bg-gold/20 rounded-full blur-[120px]" />
      </div>

      <div className="glass-strong w-full max-w-md rounded-[2rem] p-8 md:p-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block font-heading text-3xl font-semibold text-gradient-cherry dark:text-gradient-gold mb-4 heading-safe">
          Femmora Weddings
          </Link>
          <h1 className="heading-safe font-heading text-2xl md:text-3xl font-medium mb-2">Create Your Account</h1>
          <p className="text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60">
            Join Femmora Weddings as a couple planning your big day, or as a vendor.
          </p>
        </div>

        <Suspense fallback={<SignupFormFallback />}>
          <SignupForm />
        </Suspense>

        <p className="text-center text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-cherry dark:text-gold font-semibold hover:underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}