// File: src/components/shared/ThemeToggle.tsx
'use client';

import { useEffect, useState, startTransition } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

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

  const toggleTheme = () => {
    startTransition(() => {
      setTheme(isDark ? 'light' : 'dark');
    });
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-10 h-10 rounded-full flex items-center justify-center
                 bg-cherry/5 hover:bg-cherry/10 dark:bg-gold/10 dark:hover:bg-gold/20
                 border border-cherry/10 dark:border-gold/20 
                 active:scale-95 transition-transform duration-150 touch-manipulation"
    >
      {}
      <Sun
        size={18}
        className={`text-cherry absolute transition-all duration-200 ${
          isDark ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
        }`}
      />
      <Moon
        size={18}
        className={`text-gold absolute transition-all duration-200 ${
          isDark ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0'
        }`}
      />
    </button>
  );
}