// File: src/components/dashboard/ReviewResponsesTab.tsx
'use client';

import { useState, useEffect } from 'react';
import { Star, Send, CornerDownRight, Loader2, Pencil, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { respondToReviewAction } from '@/app/dashboard/review-actions';

interface DashboardReview {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  createdAt: string;
  vendorReply?: string;
}

export default function ReviewResponsesTab({ vendorId }: { vendorId: string }) {
  const supabase = createClient();
  const [reviews, setReviews] = useState<DashboardReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setReviews(
          data.map((row: any) => ({
            id: row.id,
            clientName: row.client_name,
            rating: row.rating,
            comment: row.comment,
            createdAt: row.created_at,
            vendorReply: row.vendor_reply,
          }))
        );
      }
      setLoading(false);
    };
    load();
  }, [vendorId]); // eslint-disable-line react-hooks/exhaustive-deps

  const startEditing = (review: DashboardReview) => {
    setEditingId(review.id);
    setDrafts((prev) => ({ ...prev, [review.id]: review.vendorReply || '' }));
    setError(null);
  };

  const handleSend = async (id: string) => {
    const reply = drafts[id]?.trim();
    if (!reply) return;
    setSendingId(id);
    setError(null);

    const result = await respondToReviewAction(id, vendorId, reply);
    setSendingId(null);

    if (!result.success) {
      setError(result.error || 'Something went wrong.');
      return;
    }

    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, vendorReply: reply } : r)));
    setDrafts((prev) => ({ ...prev, [id]: '' }));
    setEditingId(null);
  };

  const pendingCount = reviews.filter((r) => !r.vendorReply).length;

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="heading-safe font-heading text-2xl font-medium mb-1">Client Reviews</h2>
          <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">
            {loading
              ? 'Loading...'
              : pendingCount > 0
              ? `${pendingCount} review${pendingCount !== 1 ? 's' : ''} awaiting your response`
              : 'All reviews have been responded to'}
          </p>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="glass rounded-3xl p-12 text-center">
          <Loader2 size={24} className="mx-auto animate-spin text-obsidian/30 dark:text-ivory/30" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center">
          <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55">No reviews yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const isEditing = editingId === review.id;

            return (
              <div key={review.id} className="glass rounded-3xl p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="font-medium text-sm truncate min-w-0">{review.clientName}</p>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={12}
                        className={cn(
                          i <= review.rating ? 'fill-gold text-gold' : 'text-obsidian/20 dark:text-ivory/20'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-obsidian/45 dark:text-ivory/45 mb-3 whitespace-nowrap">
                  {new Date(review.createdAt).toLocaleDateString('en-GB', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70 mb-4">
                  {review.comment}
                </p>

                {review.vendorReply && !isEditing ? (
                  <div className="flex items-start justify-between gap-3">
                    <div className="pl-4 border-l-2 border-cherry/25 dark:border-gold/25 flex gap-2 bg-white/25 dark:bg-white/5 rounded-r-xl py-3 pr-3 flex-1 min-w-0">
                      <CornerDownRight size={14} className="text-cherry dark:text-gold shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-cherry dark:text-gold mb-1">Your Response</p>
                        <p className="text-sm leading-relaxed text-obsidian/65 dark:text-ivory/65">
                          {review.vendorReply}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => startEditing(review)}
                      aria-label="Edit response"
                      className="shrink-0 w-8 h-8 rounded-full bg-white/30 dark:bg-white/5 hover:bg-white/50 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
                    >
                      <Pencil size={13} className="text-obsidian/50 dark:text-ivory/50" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={drafts[review.id] ?? ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [review.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend(review.id)}
                      placeholder="Write a thoughtful response..."
                      className="flex-1 px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all"
                    />
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => handleSend(review.id)}
                        disabled={sendingId === review.id || !drafts[review.id]?.trim()}
                        className="flex items-center justify-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                      >
                        {sendingId === review.id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Send size={15} />
                        )}
                        {isEditing ? 'Save' : 'Reply'}
                      </button>
                      {isEditing && (
                        <button
                          onClick={() => setEditingId(null)}
                          aria-label="Cancel editing"
                          className="w-10 h-10 rounded-xl bg-white/30 dark:bg-white/5 hover:bg-white/50 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
                        >
                          <X size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}