// File: src/app/vendors/[id]/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export interface SubmitReviewResult {
  success: boolean;
  error?: string;
}

export async function submitReviewAction(
  vendorId: string,
  rating: number,
  comment: string
): Promise<SubmitReviewResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'You must be logged in to leave a review.' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'couple') {
    return {
      success: false,
      error: 'Only couples can leave vendor reviews. Vendor and admin accounts cannot submit reviews.',
    };
  }

  if (rating < 1 || rating > 5) {
    return { success: false, error: 'Please select a rating between 1 and 5 stars.' };
  }

  const trimmedComment = comment.trim();
  if (trimmedComment.length < 10) {
    return { success: false, error: 'Please write at least a short sentence about your experience.' };
  }

  const clientName = profile?.full_name || profile?.email?.split('@')[0] || 'Anonymous';

  const { error } = await supabase.from('reviews').insert({
    vendor_id: vendorId,
    client_name: clientName,
    client_user_id: user.id,
    rating,
    comment: trimmedComment,
  });

  if (error) {
    if (error.code === '23505') {
      return { success: false, error: 'You\'ve already reviewed this vendor.' };
    }
    if (error.message.includes('cannot review your own listing')) {
      return { success: false, error: 'You cannot review your own listing.' };
    }
    return { success: false, error: 'Something went wrong. Please try again.' };
  }

  revalidatePath(`/vendors/${vendorId}`);
  return { success: true };
}