// File: src/app/forgot-password/actions.ts
'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function requestPasswordResetAction(formData: FormData) {
  const email = formData.get('email') as string;
  const supabase = await createClient();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/reset-password`,
  });

  // Always show the same success message regardless of whether the email
  // exists — prevents leaking which emails are registered.
  if (error) {
    console.error('Password reset error:', error.message);
  }

  redirect('/login?message=' + encodeURIComponent('If an account exists for that email, a reset link has been sent.'));
}