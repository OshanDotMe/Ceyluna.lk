// File: src/app/signup/actions.ts
'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export interface SignupResult {
  success: boolean;
  error?: string;
}

export async function signupAction(formData: FormData): Promise<SignupResult> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const role = (formData.get('role') as string) || 'couple';

  if (password.length < 8) {
    return { success: false, error: 'Password must be at least 8 characters.' };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
      },
    },
  });

  if (error) {
    return { success: false, error: error.message };
  }

  if (!data.session) {
    redirect(`/login?message=${encodeURIComponent('Check your email to confirm your account, then log in.')}`);
  }

  if (role === 'vendor') {
    redirect('/onboarding/vendor');
  }

  redirect('/');
}