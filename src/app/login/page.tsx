// File: src/app/login/page.tsx
import { Suspense } from 'react';
import Link from 'next/link';
import LoginForm from './LoginForm';

function LoginFormFallback() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-12 rounded-xl bg-white/30 dark:bg-white/5" />
      <div className="h-12 rounded-xl bg-white/30 dark:bg-white/5" />
      <div className="h-12 rounded-xl bg-cherry/20" />
    </div>
  );
}

export default function LoginPage() {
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
          <h1 className="heading-safe font-heading text-2xl md:text-3xl font-medium mb-2">Welcome Back</h1>
          <p className="text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60">
            Log in to manage your profile or find your perfect vendors.
          </p>
        </div>

        <Suspense fallback={<LoginFormFallback />}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}