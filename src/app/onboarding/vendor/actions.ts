// File: src/app/onboarding/vendor/actions.ts
'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

export async function createVendorAction(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?redirect=/onboarding/vendor');
  }

  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const province = formData.get('province') as string;
  const district = formData.get('district') as string;
  const city = formData.get('city') as string;
  const whatsappNumber = formData.get('whatsappNumber') as string;
  const shortDescription = formData.get('shortDescription') as string;
  const fullDescription = formData.get('fullDescription') as string;

  if (!name || !category || !province || !district || !city || !whatsappNumber) {
    redirect(
      `/onboarding/vendor?error=${encodeURIComponent('Please fill in all required fields.')}`
    );
  }

  // Prevent a vendor account from creating more than one listing
  const { data: existing } = await supabase
    .from('vendors')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (existing) {
    redirect('/dashboard');
  }

  const baseSlug = slugify(name);
  const uniqueSlug = `${baseSlug}-${user.id.slice(0, 6)}`;

  const { error } = await supabase.from('vendors').insert({
    user_id: user.id,
    name,
    slug: uniqueSlug,
    category,
    province,
    district,
    city,
    whatsapp_number: whatsappNumber,
    short_description: shortDescription,
    full_description: fullDescription || null,
    status: 'pending',
    verified: false,
    featured: false,
    cover_photo: null,
    avatar: null,
  });

  if (error) {
    redirect(`/onboarding/vendor?error=${encodeURIComponent(error.message)}`);
  }

  redirect('/onboarding/vendor/success');
}