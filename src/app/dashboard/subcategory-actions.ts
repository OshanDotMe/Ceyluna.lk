// File: src/app/dashboard/subcategory-actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { EventPhotographySubcategory } from '@/types';

export interface SaveSubcategoryResult {
  success: boolean;
  error?: string;
}

const VALID_SUBCATEGORIES: EventPhotographySubcategory[] = [
  'Baby Photography',
  'Food Photography',
  'Commercial Photography',
  'Real Estate Photography',
];

export async function saveSubcategoriesAction(
  vendorId: string,
  subcategories: EventPhotographySubcategory[]
): Promise<SaveSubcategoryResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Not authenticated.' };

  const { data: vendor } = await supabase
    .from('vendors')
    .select('user_id, category')
    .eq('id', vendorId)
    .single();

  if (vendor?.user_id !== user.id) {
    return { success: false, error: 'You can only edit your own listing.' };
  }

  if (vendor.category !== 'event-photography') {
    return { success: false, error: 'Sub-categories only apply to the Event Photography category.' };
  }

  // Defensive filter — matches the database's own check constraint, so
  // an invalid value is rejected here with a clean message before it
  // ever reaches Postgres and surfaces a raw constraint-violation error.
  const cleaned = subcategories.filter((s) => VALID_SUBCATEGORIES.includes(s));

  if (cleaned.length === 0) {
    return { success: false, error: 'Select at least one sub-category.' };
  }

  const { error } = await supabase
    .from('vendors')
    .update({ subcategories: cleaned })
    .eq('id', vendorId);

  if (error) return { success: false, error: error.message };

  revalidatePath(`/vendors/${vendorId}`);
  revalidatePath('/vendors');
  revalidatePath('/dashboard');

  return { success: true };
}