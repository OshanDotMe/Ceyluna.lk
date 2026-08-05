// File: src/app/admin/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { sendVendorStatusEmail } from '@/lib/email';

async function assertAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') throw new Error('Not authorized');

  return supabase;
}

async function getVendorOwnerEmail(supabase: any, vendorId: string) {
  const { data: vendor } = await supabase.from('vendors').select('user_id, name').eq('id', vendorId).single();
  if (!vendor?.user_id) return null;

  const { data: profile } = await supabase.from('profiles').select('email').eq('id', vendor.user_id).single();
  return profile?.email ? { email: profile.email, name: vendor.name } : null;
}

export async function approveVendorAction(vendorId: string) {
  const supabase = await assertAdmin();

  const owner = await getVendorOwnerEmail(supabase, vendorId);

  const { error } = await supabase
    .from('vendors')
    .update({ status: 'approved', rejection_reason: null })
    .eq('id', vendorId);

  if (error) throw new Error(error.message);

  if (owner) await sendVendorStatusEmail(owner.email, owner.name, 'approved');

  revalidatePath('/admin');
  revalidatePath('/admin/vendors');
}

export async function rejectVendorAction(vendorId: string, reason: string) {
  const supabase = await assertAdmin();

  const owner = await getVendorOwnerEmail(supabase, vendorId);

  const { error } = await supabase
    .from('vendors')
    .update({ status: 'rejected', rejection_reason: reason || null })
    .eq('id', vendorId);

  if (error) throw new Error(error.message);

  if (owner) await sendVendorStatusEmail(owner.email, owner.name, 'rejected', reason);

  revalidatePath('/admin');
  revalidatePath('/admin/vendors');
}

export async function suspendVendorAction(vendorId: string) {
  const supabase = await assertAdmin();

  const owner = await getVendorOwnerEmail(supabase, vendorId);

  const { error } = await supabase.from('vendors').update({ status: 'suspended' }).eq('id', vendorId);
  if (error) throw new Error(error.message);

  if (owner) await sendVendorStatusEmail(owner.email, owner.name, 'suspended');

  revalidatePath('/admin/vendors');
}

export async function reactivateVendorAction(vendorId: string) {
  const supabase = await assertAdmin();
  const { error } = await supabase.from('vendors').update({ status: 'approved' }).eq('id', vendorId);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vendors');
}

export async function toggleFeaturedAction(vendorId: string, currentlyFeatured: boolean) {
  const supabase = await assertAdmin();
  const { error } = await supabase.from('vendors').update({ featured: !currentlyFeatured }).eq('id', vendorId);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/vendors');
  revalidatePath('/');
}