// File: src/components/shared/ThemeToggle.tsx
'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="relative w-10 h-10 rounded-full flex items-center justify-center
                 bg-cherry/5 hover:bg-cherry/10 dark:bg-gold/10 dark:hover:bg-gold/20
                 border border-cherry/10 dark:border-gold/20 transition-colors duration-300"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25 }}
          className="absolute"
        >
          {isDark ? (
            <Moon size={18} className="text-gold" />
          ) : (
            <Sun size={18} className="text-cherry" />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}