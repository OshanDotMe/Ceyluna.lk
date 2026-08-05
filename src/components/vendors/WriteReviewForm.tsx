// File: src/components/vendors/WriteReviewForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Loader2, CheckCircle2, LogIn, Info } from 'lucide-react';
import { submitReviewAction } from '@/app/vendors/[id]/actions';

interface WriteReviewFormProps {
  vendorId: string;
  isLoggedIn: boolean;
  userRole: string | null;
  alreadyReviewed: boolean;
}

export default function WriteReviewForm({
  vendorId,
  isLoggedIn,
  userRole,
  alreadyReviewed,
}: WriteReviewFormProps) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="glass rounded-3xl p-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cherry/10 dark:bg-gold/10 flex items-center justify-center shrink-0">
            <LogIn size={18} className="text-cherry dark:text-gold" />
          </div>
          <p className="text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70">
            <Link
              href={`/login?redirect=/vendors/${vendorId}`}
              className="font-semibold text-cherry dark:text-gold hover:underline underline-offset-4"
            >
              Log in
            </Link>{' '}
            to share your experience with this vendor.
          </p>
        </div>
      </div>
    );
  }

  // Logged in, but not a couple account — vendors/admins can't leave reviews
  if (userRole !== 'couple') {
    return (
      <div className="glass rounded-3xl p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-obsidian/10 dark:bg-white/10 flex items-center justify-center shrink-0">
          <Info size={18} className="text-obsidian/50 dark:text-ivory/50" />
        </div>
        <p className="text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60">
          Reviews can only be submitted by couples browsing for vendors.
        </p>
      </div>
    );
  }

  if (alreadyReviewed || submitted) {
    return (
      <div className="glass rounded-3xl p-6 flex items-center gap-3 border-l-4 border-l-green-500">
        <CheckCircle2 size={20} className="text-green-600 dark:text-green-400 shrink-0" />
        <p className="text-sm leading-relaxed">
          {submitted
            ? 'Thank you — your review has been posted.'
            : 'You\'ve already reviewed this vendor.'}
        </p>
      </div>
    );
  }

  const handleSubmit = async () => {
    setError(null);
    setSubmitting(true);
    const result = await submitReviewAction(vendorId, rating, comment);
    setSubmitting(false);

    if (!result.success) {
      setError(result.error || 'Something went wrong.');
      return;
    }

    setSubmitted(true);
    router.refresh();
  };

  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="heading-safe font-heading text-xl font-medium mb-1">Share Your Experience</h3>
      <p className="text-sm leading-relaxed text-obsidian/55 dark:text-ivory/55 mb-5">
        Help other couples by leaving an honest review.
      </p>

      <div className="flex items-center gap-1.5 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
            className="p-0.5"
          >
            <Star
              size={28}
              className={
                star <= (hoverRating || rating)
                  ? 'fill-gold text-gold transition-colors'
                  : 'text-obsidian/20 dark:text-ivory/20 transition-colors'
              }
            />
          </button>
        ))}
        {rating > 0 && (
          <span className="ml-2 text-sm font-medium text-obsidian/60 dark:text-ivory/60">
            {rating} / 5
          </span>
        )}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
        placeholder="Tell us about your experience — what stood out, how the vendor communicated, and whether you'd recommend them..."
        className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10 text-sm outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10 transition-all resize-none leading-relaxed mb-3"
      />

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 mb-3">{error}</p>
      )}

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleSubmit}
        disabled={submitting || rating === 0 || comment.trim().length < 10}
        className="flex items-center gap-2 bg-cherry hover:bg-cherry-dark disabled:opacity-50 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shadow-luxury"
      >
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? 'Submitting...' : 'Submit Review'}
      </motion.button>
    </div>
  );
}