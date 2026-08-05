// File: src/app/dashboard/review-actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export interface ReplyResult {
  success: boolean;
  error?: string;
}

export async function respondToReviewAction(
  reviewId: string,
  vendorId: string,
  reply: string
): Promise<ReplyResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Not authenticated.' };

  const trimmed = reply.trim();
  if (!trimmed) return { success: false, error: 'Reply cannot be empty.' };

  // RLS also enforces this (vendor owner only), but checking here gives
  // us a clean error message instead of a raw Postgres error string.
  const { data: vendor } = await supabase.from('vendors').select('user_id').eq('id', vendorId).single();
  if (vendor?.user_id !== user.id) {
    return { success: false, error: 'You can only respond to reviews on your own listing.' };
  }

  const { error } = await supabase
    .from('reviews')
    .update({ vendor_reply: trimmed, vendor_replied_at: new Date().toISOString() })
    .eq('id', reviewId);

  if (error) return { success: false, error: error.message };

  // This is the key fix — without this, the public /vendors/[id] page
  // can keep showing a stale cached version with no reply.
  revalidatePath(`/vendors/${vendorId}`);
  revalidatePath('/dashboard');

  return { success: true };
}