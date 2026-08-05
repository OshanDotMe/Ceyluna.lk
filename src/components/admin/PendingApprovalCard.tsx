// File: src/components/admin/PendingApprovalCard.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, MessageCircle, CheckCircle2, XCircle, Loader2, ExternalLink } from 'lucide-react';
import { Vendor } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { approveVendorAction, rejectVendorAction } from '@/app/admin/actions';

export default function PendingApprovalCard({ vendor }: { vendor: Vendor }) {
  const [processing, setProcessing] = useState(false);
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [resolved, setResolved] = useState<'approved' | 'rejected' | null>(null);

  const categoryName = CATEGORIES.find((c) => c.slug === vendor.category)?.name;

  const handleApprove = async () => {
    setProcessing(true);
    try {
      await approveVendorAction(vendor.id);
      setResolved('approved');
    } catch (err) {
      console.error(err);
    }
    setProcessing(false);
  };

  const handleReject = async () => {
    setProcessing(true);
    try {
      await rejectVendorAction(vendor.id, rejectReason);
      setResolved('rejected');
    } catch (err) {
      console.error(err);
    }
    setProcessing(false);
  };

  if (resolved) {
    return (
      <div className="glass rounded-3xl p-6 flex items-center gap-3">
        {resolved === 'approved' ? (
          <CheckCircle2 size={20} className="text-green-600 dark:text-green-400 shrink-0" />
        ) : (
          <XCircle size={20} className="text-red-500 shrink-0" />
        )}
        <p className="text-sm">
          <strong>{vendor.name}</strong> was {resolved}.
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex flex-col md:flex-row gap-5">
        <div className="relative w-full md:w-40 h-40 rounded-2xl overflow-hidden shrink-0 bg-cherry/5 dark:bg-gold/5">
          {vendor.avatar && (
            <Image src={vendor.avatar} alt={vendor.name} fill sizes="160px" className="object-cover" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
            <div>
              <h3 className="font-heading text-xl font-medium">{vendor.name}</h3>
              <div className="flex items-center gap-3 text-sm text-obsidian/60 dark:text-ivory/60 mt-1">
                <span className="px-2.5 py-0.5 rounded-full bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10 text-xs font-medium">
                  {categoryName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={13} />
                  {vendor.city}, {vendor.district}
                </span>
              </div>
            </div>
            <a
              href={`https://wa.me/${vendor.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-obsidian/50 dark:text-ivory/50 hover:text-cherry dark:hover:text-gold transition-colors shrink-0"
            >
              <MessageCircle size={13} />
              {vendor.whatsappNumber}
            </a>
          </div>

          <p className="text-sm text-obsidian/70 dark:text-ivory/70 mb-4 leading-relaxed">
            {vendor.shortDescription}
          </p>

          {!showRejectInput ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleApprove}
                disabled={processing}
                className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-60 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
              >
                {processing ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle2 size={15} />}
                Approve
              </button>
              <button
                onClick={() => setShowRejectInput(true)}
                disabled={processing}
                className="flex items-center gap-2 bg-white/30 dark:bg-white/5 hover:bg-red-500/10 border border-white/40 dark:border-white/10 disabled:opacity-60 text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
              >
                <XCircle size={15} className="text-red-500" />
                Reject
              </button>
              <Link
                href={`/vendors/${vendor.id}`}
                target="_blank"
                className="flex items-center gap-1.5 text-xs text-obsidian/50 dark:text-ivory/50 hover:text-cherry dark:hover:text-gold transition-colors ml-auto"
              >
                View Full Profile
                <ExternalLink size={12} />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <input
                type="text"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Reason for rejection (shown to the vendor)"
                className="w-full px-4 py-2.5 rounded-xl bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/40 dark:focus:border-gold/40 transition-colors"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleReject}
                  disabled={processing}
                  className="flex items-center gap-2 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                >
                  {processing ? <Loader2 size={15} className="animate-spin" /> : <XCircle size={15} />}
                  Confirm Rejection
                </button>
                <button
                  onClick={() => setShowRejectInput(false)}
                  disabled={processing}
                  className="text-sm font-medium px-5 py-2.5 rounded-xl border border-white/40 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}