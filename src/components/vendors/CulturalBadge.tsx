// File: src/components/vendors/CulturalBadge.tsx
import { CulturalTradition } from '@/types';
import { cn } from '@/lib/utils';

const TRADITION_LABELS: Record<CulturalTradition, string> = {
  Muslim: 'Nikah Specialist',
  Tamil: 'Traditional Hindu Customs',
  Sinhala: 'Poruwa Ceremony',
  Christian: 'Church Ceremony',
  General: 'All Traditions',
};

const TRADITION_STYLES: Record<CulturalTradition, string> = {
  Muslim: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Tamil: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
  Sinhala: 'bg-gold/15 text-gold',
  Christian: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  General: 'bg-obsidian/10 dark:bg-white/10 text-obsidian/60 dark:text-ivory/60',
};

export default function CulturalBadge({
  tradition,
  size = 'sm',
}: {
  tradition: CulturalTradition;
  size?: 'sm' | 'md';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold whitespace-nowrap',
        TRADITION_STYLES[tradition],
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      )}
    >
      {TRADITION_LABELS[tradition]}
    </span>
  );
}