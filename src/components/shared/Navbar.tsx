// File: src/components/shared/Navbar.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, LayoutDashboard, Search, LogOut, ShieldCheck } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { mergeGuestFavoritesOnLogin } from '@/lib/favorites';
import type { User } from '@supabase/supabase-js';

const NAV_LINKS = [
  { label: 'Vendors', href: '/vendors' },
  { label: 'Favorites', href: '/favorites' },
];

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const supabase = createClient();

    const fetchRole = async (userId: string) => {
      const { data } = await supabase.from('profiles').select('role').eq('id', userId).single();
      setRole(data?.role || null);
    };

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) fetchRole(user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        fetchRole(session.user.id);
        if (event === 'SIGNED_IN') {
          mergeGuestFavoritesOnLogin(session.user.id);
        }
      } else {
        setRole(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setRole(null);
    setMobileOpen(false);
    router.refresh();
    router.push('/');
    setLoggingOut(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform-gpu',
        scrolled ? 'py-3' : 'py-6'
      )}
    >
      <div
        className={cn(
          'max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between transition-all duration-300 transform-gpu',
          scrolled && 'nav-scrolled rounded-full py-2.5'
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 group shrink-0" prefetch={false}>
          <span className="font-heading text-2xl md:text-3xl font-semibold tracking-wide text-gradient-cherry dark:text-gradient-gold heading-safe">
            Ceyluna
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button className="px-4 py-2 rounded-full font-body text-sm font-medium tracking-wide text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold transition-colors">
              Categories
            </button>
            <AnimatePresence>
              {categoriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="glass-strong absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[580px] rounded-3xl p-4 grid grid-cols-2 gap-1 transform-gpu"
                >
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/vendors?category=${cat.slug}`}
                      prefetch={false}
                      className="px-3.5 py-2.5 rounded-xl text-sm leading-snug text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={cn(
                'relative px-4 py-2 rounded-full font-body text-sm font-medium tracking-wide transition-colors',
                pathname === link.href
                  ? 'text-cherry dark:text-gold'
                  : 'text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold'
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-active-glow"
                  className="absolute inset-0 -z-10 rounded-full bg-cherry/8 dark:bg-gold/10 ring-1 ring-cherry/15 dark:ring-gold/20 transform-gpu"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/vendors"
            prefetch={false}
            className="hidden md:flex items-center gap-1.5 px-4 py-2.5 rounded-full
                       bg-cherry text-white text-sm font-medium hover:bg-cherry-dark
                       transition-colors shadow-luxury whitespace-nowrap"
          >
            <Search size={15} />
            Find Vendors
          </Link>

          {user ? (
            <>
              {role === 'vendor' && (
                <Link
                  href="/dashboard"
                  prefetch={false}
                  className="hidden md:flex items-center justify-center w-10 h-10 rounded-full
                             bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10
                             hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
                  aria-label="Vendor dashboard"
                >
                  <LayoutDashboard size={17} className="text-cherry dark:text-gold" />
                </Link>
              )}
              {role === 'admin' && (
                <Link
                  href="/admin"
                  prefetch={false}
                  className="hidden md:flex items-center justify-center w-10 h-10 rounded-full
                             bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10
                             hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
                  aria-label="Admin panel"
                >
                  <ShieldCheck size={17} className="text-cherry dark:text-gold" />
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                aria-label="Log out"
                className="hidden md:flex items-center justify-center w-10 h-10 rounded-full
                           bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10
                           hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors disabled:opacity-60"
              >
                <LogOut size={16} className="text-cherry dark:text-gold" />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              prefetch={false}
              className="hidden md:flex items-center px-4 py-2.5 rounded-full text-sm font-medium
                         bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10
                         text-obsidian dark:text-ivory hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors whitespace-nowrap"
            >
              Log In
            </Link>
          )}

          <ThemeToggle />

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full
                       bg-white/95 dark:bg-neutral-900/95 border border-neutral-200/80 dark:border-white/10 text-obsidian dark:text-ivory"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="nav-scrolled lg:hidden mt-3 mx-4 rounded-3xl overflow-hidden transform-gpu"
          >
            <div className="flex flex-col p-4 gap-1 max-h-[70vh] overflow-y-auto scrollbar-hide">
              <p className="px-3.5 pt-2 pb-1.5 text-xs uppercase tracking-widest text-cherry/50 dark:text-gold/50">
                Categories
              </p>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/vendors?category=${cat.slug}`}
                  prefetch={false}
                  className="px-3.5 py-2.5 rounded-xl text-sm leading-snug text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10"
                >
                  {cat.name}
                </Link>
              ))}
              <div className="h-px bg-cherry/10 dark:bg-gold/10 my-2" />
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2"
                >
                  {link.href === '/favorites' && <Heart size={15} />}
                  {link.label}
                </Link>
              ))}
              {role === 'vendor' && (
                <Link
                  href="/dashboard"
                  prefetch={false}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2"
                >
                  <LayoutDashboard size={15} />
                  Vendor Dashboard
                </Link>
              )}
              {role === 'admin' && (
                <Link
                  href="/admin"
                  prefetch={false}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2"
                >
                  <ShieldCheck size={15} />
                  Admin Panel
                </Link>
              )}
              <div className="h-px bg-cherry/10 dark:bg-gold/10 my-2" />
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2 disabled:opacity-60"
                >
                  <LogOut size={15} />
                  {loggingOut ? 'Logging out...' : 'Log Out'}
                </button>
              ) : (
                <Link
                  href="/login"
                  prefetch={false}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-obsidian dark:text-ivory hover:bg-cherry/5 dark:hover:bg-gold/10"
                >
                  Log In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}