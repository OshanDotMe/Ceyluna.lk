// File: src/components/shared/Pagination.tsx
'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`${pathname}?${params.toString()}`);
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="glass w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((page, i) => (
        <div key={page} className="flex items-center gap-2">
          {i > 0 && pages[i - 1] !== page - 1 && (
            <span className="text-obsidian/30 dark:text-ivory/30 text-sm">…</span>
          )}
          <button
            onClick={() => goToPage(page)}
            className={cn(
              'w-10 h-10 rounded-full text-sm font-medium transition-colors',
              page === currentPage
                ? 'bg-cherry text-white shadow-luxury'
                : 'glass hover:bg-cherry/10 dark:hover:bg-gold/10'
            )}
          >
            {page}
          </button>
        </div>
      ))}

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="glass w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}