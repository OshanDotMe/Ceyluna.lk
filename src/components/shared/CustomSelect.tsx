// File: src/components/shared/CustomSelect.tsx
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  disabled = false,
  icon,
  className,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  const selected = options.find((o) => o.value === value);

  // Outside click closes the dropdown
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Reset highlight to the currently selected option whenever it opens
  useEffect(() => {
    if (open) {
      const idx = options.findIndex((o) => o.value === value);
      setHighlightedIndex(idx >= 0 ? idx : 0);
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll the highlighted option into view as the user navigates with arrows
  useEffect(() => {
    if (open && highlightedIndex >= 0) {
      optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, open]);

  const selectAt = useCallback(
    (index: number) => {
      const opt = options[index];
      if (opt) {
        onChange(opt.value);
        setOpen(false);
      }
    },
    [options, onChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((i) => Math.min(i + 1, options.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        selectAt(highlightedIndex);
        break;
      case 'Escape':
        e.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-left transition-all',
          'bg-white/50 dark:bg-white/[0.06] border border-white/50 dark:border-white/10',
          'focus:outline-none focus:border-cherry/50 dark:focus:border-gold/50 focus:ring-2 focus:ring-cherry/10 dark:focus:ring-gold/10',
          disabled && 'opacity-50 cursor-not-allowed',
          open && 'border-cherry/50 dark:border-gold/50 ring-2 ring-cherry/10 dark:ring-gold/10'
        )}
      >
        {icon && <span className="text-cherry dark:text-gold shrink-0">{icon}</span>}
        <span
          className={cn(
            'flex-1 truncate',
            selected ? 'text-obsidian dark:text-ivory' : 'text-obsidian/40 dark:text-ivory/40'
          )}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            'text-cherry dark:text-gold shrink-0 transition-transform duration-200',
            open && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-2 w-full max-h-64 overflow-y-auto rounded-2xl
                       bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-white/10
                       shadow-lg p-1.5 select-scrollbar"
          >
            {options.length === 0 ? (
              <li className="px-4 py-3 text-sm text-obsidian/40 dark:text-ivory/40">No options</li>
            ) : (
              options.map((opt, i) => {
                const isSelected = opt.value === value;
                const isHighlighted = i === highlightedIndex;
                return (
                  <li
                    key={opt.value}
                    ref={(el) => {
                      optionRefs.current[i] = el;
                    }}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(i)}
                    onClick={() => selectAt(i)}
                    className={cn(
                      'flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm cursor-pointer transition-colors truncate',
                      isHighlighted
                        ? 'bg-cherry/10 dark:bg-gold/10 text-cherry dark:text-gold'
                        : 'text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/5'
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && <Check size={14} className="shrink-0 text-cherry dark:text-gold" />}
                  </li>
                );
              })
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}