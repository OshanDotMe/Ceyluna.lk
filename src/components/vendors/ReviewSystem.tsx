// File: src/components/vendors/ReviewSystem.tsx
'use client';

import { useState } from 'react';
import { Star, CornerDownRight } from 'lucide-react';
import { Review } from '@/types';
import { cn } from '@/lib/utils';

export default function ReviewSystem({
  reviews,
  averageRating,
}: {
  reviews: Review[];
  averageRating: number;
}) {
  const [visibleCount, setVisibleCount] = useState(3);
  const visibleReviews = reviews.slice(0, visibleCount);

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage:
      reviews.length > 0
        ? (reviews.filter((r) => r.rating === star).length / reviews.length) * 100
        : 0,
  }));

  return (
    <div>
      {/* Summary */}
      <div className="flex flex-col md:flex-row gap-8 mb-10 p-6 glass rounded-3xl">
        <div className="text-center md:border-r md:border-white/40 dark:md:border-white/10 md:pr-8">
          <p className="font-heading text-5xl font-semibold text-gradient-cherry dark:text-gradient-gold">
            {averageRating.toFixed(1)}
          </p>
          <div className="flex items-center justify-center gap-0.5 my-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={14}
                className={i <= Math.round(averageRating) ? 'fill-gold text-gold' : 'text-obsidian/20 dark:text-ivory/20'}
              />
            ))}
          </div>
          <p className="text-xs text-obsidian/50 dark:text-ivory/50">
            {reviews.length} review{reviews.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex-1 space-y-1.5">
          {ratingBreakdown.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-3 text-obsidian/60 dark:text-ivory/60">{star}</span>
              <Star size={11} className="fill-gold text-gold shrink-0" />
              <div className="flex-1 h-1.5 rounded-full bg-white/30 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-6 text-right text-obsidian/40 dark:text-ivory/40">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews list */}
      <div className="space-y-5">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="glass p-5 rounded-3xl"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-sm">{review.clientName}</p>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={12}
                    className={cn(
                      i <= review.rating
                        ? 'fill-gold text-gold'
                        : 'text-obsidian/20 dark:text-ivory/20'
                    )}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-obsidian/40 dark:text-ivory/40 mb-3">
              {new Date(review.createdAt).toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <p className="text-sm text-obsidian/70 dark:text-ivory/70 leading-relaxed">
              {review.comment}
            </p>

            {review.vendorReply && (
              <div className="mt-4 pl-4 border-l-2 border-cherry/20 dark:border-gold/20 flex gap-2
                              bg-white/20 dark:bg-white/5 rounded-r-xl py-3 pr-3">
                <CornerDownRight size={14} className="text-cherry dark:text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-cherry dark:text-gold mb-1">
                    Vendor Response
                  </p>
                  <p className="text-sm text-obsidian/60 dark:text-ivory/60 leading-relaxed">
                    {review.vendorReply}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {visibleCount < reviews.length && (
        <button
          onClick={() => setVisibleCount((c) => c + 5)}
          className="glass mt-6 w-full py-3 rounded-2xl
                     text-sm font-medium hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
        >
          Show More Reviews
        </button>
      )}
    </div>
  );
}