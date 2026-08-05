// File: src/components/admin/AdminVendorRow.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Sparkles, Ban, RotateCcw, ExternalLink, Loader2 } from 'lucide-react';
import { Vendor } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import {
  toggleFeaturedAction,
  suspendVendorAction,
  reactivateVendorAction,
} from '@/app/admin/actions';

const STATUS_STYLES: Record<string, string> = {
  approved: 'bg-green-500/15 text-green-700 dark:text-green-400 ring-1 ring-green-500/20',
  pending: 'bg-gold/15 text-gold ring-1 ring-gold/25',
  rejected: 'bg-red-500/15 text-red-600 dark:text-red-400 ring-1 ring-red-500/20',
  suspended: 'bg-obsidian/10 dark:bg-white/10 text-obsidian/60 dark:text-ivory/60 ring-1 ring-obsidian/10 dark:ring-white/10',
};

export default function AdminVendorRow({ vendor }: { vendor: Vendor }) {
  const [status, setStatus] = useState(vendor.status);
  const [featured, setFeatured] = useState(vendor.featured);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const categoryName = CATEGORIES.find((c) => c.slug === vendor.category)?.name;

  const handleToggleFeatured = async () => {
    setLoadingAction('featured');
    try {
      await toggleFeaturedAction(vendor.id, featured);
      setFeatured((f) => !f);
    } catch (err) {
      console.error(err);
    }
    setLoadingAction(null);
  };

  const handleSuspend = async () => {
    setLoadingAction('suspend');
    try {
      await suspendVendorAction(vendor.id);
      setStatus('suspended');
    } catch (err) {
      console.error(err);
    }
    setLoadingAction(null);
  };

  const handleReactivate = async () => {
    setLoadingAction('reactivate');
    try {
      await reactivateVendorAction(vendor.id);
      setStatus('approved');
    } catch (err) {
      console.error(err);
    }
    setLoadingAction(null);
  };

  return (
    <tr className="border-b border-white/30 dark:border-white/5 last:border-0 hover:bg-white/20 dark:hover:bg-white/[0.03] transition-colors">
      <td className="px-5 py-4 max-w-[220px]">
        <p className="font-medium truncate">{vendor.name}</p>
        <p className="text-xs text-obsidian/50 dark:text-ivory/50 truncate">{categoryName}</p>
      </td>
      <td className="px-5 py-4">
        <span className={cn('inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize whitespace-nowrap', STATUS_STYLES[status])}>
          {status}
        </span>
      </td>
      <td className="px-5 py-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleFeatured}
          disabled={loadingAction === 'featured'}
          aria-label="Toggle featured"
          className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
            featured
              ? 'bg-gold text-white shadow-luxury-gold'
              : 'bg-white/40 dark:bg-white/5 text-obsidian/40 dark:text-ivory/40 hover:bg-white/60 dark:hover:bg-white/10'
          )}
        >
          {loadingAction === 'featured' ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Sparkles size={14} />
          )}
        </motion.button>
      </td>
      <td className="px-5 py-4">
        <span className="flex items-center gap-1 text-xs font-semibold text-gold whitespace-nowrap">
          <Star size={12} fill="currentColor" />
          {vendor.rating} <span className="text-obsidian/40 dark:text-ivory/40 font-normal">({vendor.reviewCount})</span>
        </span>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/vendors/${vendor.id}`}
            target="_blank"
            aria-label="View public profile"
            className="w-8 h-8 rounded-full bg-white/40 dark:bg-white/5 hover:bg-white/60 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <ExternalLink size={13} />
          </Link>

          {status === 'suspended' ? (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleReactivate}
              disabled={loadingAction === 'reactivate'}
              aria-label="Reactivate vendor"
              className="w-8 h-8 rounded-full bg-green-500/15 hover:bg-green-500/25 flex items-center justify-center transition-colors"
            >
              {loadingAction === 'reactivate' ? (
                <Loader2 size={13} className="animate-spin text-green-600" />
              ) : (
                <RotateCcw size={13} className="text-green-600 dark:text-green-400" />
              )}
            </motion.button>
          ) : (
            status === 'approved' && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSuspend}
                disabled={loadingAction === 'suspend'}
                aria-label="Suspend vendor"
                className="w-8 h-8 rounded-full bg-red-500/15 hover:bg-red-500/25 flex items-center justify-center transition-colors"
              >
                {loadingAction === 'suspend' ? (
                  <Loader2 size={13} className="animate-spin text-red-500" />
                ) : (
                  <Ban size={13} className="text-red-500" />
                )}
              </motion.button>
            )
          )}
        </div>
      </td>
    </tr>
  );
}