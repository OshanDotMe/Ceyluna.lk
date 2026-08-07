// File: src/app/dashboard/pricing-actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { PricingPackage, PricingType } from '@/types';

export interface SavePricingResult {
  success: boolean;
  error?: string;
}

export async function savePricingAction(
  vendorId: string,
  startingPrice: number | null,
  pricingType: PricingType | null,
  packages: PricingPackage[]
): Promise<SavePricingResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: 'Not authenticated.' };

  const { data: vendor } = await supabase.from('vendors').select('user_id').eq('id', vendorId).single();
  if (vendor?.user_id !== user.id) {
    return { success: false, error: 'You can only edit pricing for your own listing.' };
  }

  if (startingPrice !== null && startingPrice < 0) {
    return { success: false, error: 'Starting price cannot be negative.' };
  }

  // Basic shape validation before it hits the database as JSONB
  for (const pkg of packages) {
    if (!pkg.name.trim()) return { success: false, error: 'Every package needs a name.' };
    if (pkg.price < 0) return { success: false, error: 'Package prices cannot be negative.' };
  }

  const { error } = await supabase
    .from('vendors')
    .update({
      starting_price: startingPrice,
      pricing_type: pricingType,
      packages: packages.filter((p) => p.name.trim()), // drop empty draft rows
    })
    .eq('id', vendorId);

  if (error) return { success: false, error: error.message };

  revalidatePath(`/vendors/${vendorId}`);
  revalidatePath('/dashboard');
  revalidatePath('/vendors');

  return { success: true };
}