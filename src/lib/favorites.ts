// File: src/lib/favorites.ts
import { supabase } from './supabaseClient';
import { Vendor } from '@/types';
import { mapDbVendorToVendor } from './mockVendors';

const LOCAL_KEY = 'mywed_favorites';

export async function mergeGuestFavoritesOnLogin(userId: string): Promise<void> {
  if (typeof window === 'undefined') return;

  const localIds: string[] = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  if (localIds.length === 0) return;

  // Insert any local favorites that aren't already bookmarked for this user.
  // onConflict on the (user_id, vendor_id) unique constraint makes this safe to re-run.
  const rows = localIds.map((vendorId) => ({ user_id: userId, vendor_id: vendorId }));

  await supabase.from('bookmarks').upsert(rows, { onConflict: 'user_id,vendor_id', ignoreDuplicates: true });

  // Clear local storage now that everything's merged server-side
  localStorage.removeItem(LOCAL_KEY);
}

/**
 * Gets the current user's favorited vendor IDs.
 * Falls back to localStorage for logged-out (guest) users.
 */
export async function getFavoriteIds(): Promise<string[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  }

  const { data, error } = await supabase
    .from('bookmarks')
    .select('vendor_id')
    .eq('user_id', user.id);

  if (error) {
    console.error('Error fetching bookmarks:', error.message);
    return [];
  }

  return (data || []).map((row) => row.vendor_id);
}

/**
 * Fetches full vendor records for the current user's favorites.
 */
export async function getFavoriteVendors(): Promise<Vendor[]> {
  const ids = await getFavoriteIds();
  if (ids.length === 0) return [];

  const { data, error } = await supabase.from('vendors').select('*').in('id', ids);

  if (error) {
    console.error('Error fetching favorite vendors:', error.message);
    return [];
  }

  return (data || []).map(mapDbVendorToVendor);
}

/**
 * Toggles a vendor's favorite status for the current user.
 * Falls back to localStorage for guests.
 */
export async function toggleFavorite(vendorId: string, isFavorited: boolean): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const saved: string[] = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
    const updated = isFavorited
      ? saved.filter((id) => id !== vendorId)
      : [...saved, vendorId];
    localStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
    return;
  }

  if (isFavorited) {
    await supabase.from('bookmarks').delete().eq('user_id', user.id).eq('vendor_id', vendorId);
  } else {
    await supabase.from('bookmarks').insert({ user_id: user.id, vendor_id: vendorId });
  }
}