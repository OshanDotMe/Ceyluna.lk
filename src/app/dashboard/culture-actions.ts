// File: src/app/dashboard/culture-actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { CulturalTradition } from '@/types';

export interface SaveCultureResult {
  success: boolean;
  error?: string;
}

const VALID_TRADITIONS: CulturalTradition[] = ['Muslim', 'Tamil', 'Sinhala', 'Christian', 'General'];

export async function saveCulturalSpecializationAction(
  vendorId: string,
  traditions: CulturalTradition[]
): Promise<SaveCultureResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Not authenticated.' };

  const { data: vendor } = await supabase.from('vendors').select('user_id').eq('id', vendorId).single();
  if (vendor?.user_id !== user.id) {
    return { success: false, error: 'You can only edit your own listing.' };
  }

  // Defensive filter — only ever write recognized values to the array,
  // regardless of what the client sends
  const cleaned = traditions.filter((t) => VALID_TRADITIONS.includes(t));

  const { error } = await supabase
    .from('vendors')
    .update({ cultural_specialization: cleaned })
    .eq('id', vendorId);

  if (error) return { success: false, error: error.message };

  revalidatePath(`/vendors/${vendorId}`);
  revalidatePath('/vendors');
  revalidatePath('/dashboard');

  return { success: true };
}