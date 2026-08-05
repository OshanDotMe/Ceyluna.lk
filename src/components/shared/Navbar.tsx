// File: src/components/shared/Navbar.tsx
'use client';

import { useEffect, useState, startTransition } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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

  // Passive scroll listener (Mobile CPU/Battery usage එක අඩු කරයි)
  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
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

  // Touch lag එක නැති කිරීමට React startTransition භාවිතය
  const toggleMobileMenu = () => {
    startTransition(() => {
      setMobileOpen((prev) => !prev);
    });
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-6'
      )}
    >
      <div
        className={cn(
          'max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between transition-all duration-300',
          // Mobile වලදී heavy backdrop-blur වෙනුවට high opacity background භාවිත කර ඇත
          scrolled && 'bg-white/95 dark:bg-neutral-900/95 md:glass-strong rounded-full py-2.5 shadow-md md:shadow-none'
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="font-heading text-2xl md:text-3xl font-semibold tracking-wide text-gradient-cherry dark:text-gradient-gold heading-safe">
            Ceylon Wedding
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button className="px-4 py-2 rounded-full font-body text-sm font-medium tracking-wide hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold transition-colors">
              Categories
            </button>
            {categoriesOpen && (
              <div className="glass-strong absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[580px] rounded-3xl p-4 grid grid-cols-2 gap-1 animate-in fade-in zoom-in-95 duration-150 before:content-[''] before:absolute before:-top-3 before:left-0 before:w-full before:h-3">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/vendors?category=${cat.slug}`}
                    className="px-3.5 py-2.5 rounded-xl text-sm leading-snug hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'relative px-4 py-2 rounded-full font-body text-sm font-medium tracking-wide transition-colors',
                pathname === link.href
                  ? 'text-cherry dark:text-gold bg-cherry/8 dark:bg-gold/10'
                  : 'hover:bg-cherry/5 dark:hover:bg-gold/10 hover:text-cherry dark:hover:text-gold'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/vendors"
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
                  className="glass hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
                  aria-label="Vendor dashboard"
                >
                  <LayoutDashboard size={17} className="text-cherry dark:text-gold" />
                </Link>
              )}
              {role === 'admin' && (
                <Link
                  href="/admin"
                  className="glass hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors"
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
                className="glass hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors disabled:opacity-60"
              >
                <LogOut size={16} className="text-cherry dark:text-gold" />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="glass hidden md:flex items-center px-4 py-2.5 rounded-full text-sm font-medium hover:bg-cherry/10 dark:hover:bg-gold/10 transition-colors whitespace-nowrap"
            >
              Log In
            </Link>
          )}

          <ThemeToggle />

          <button
            onClick={toggleMobileMenu}
            className="bg-white/90 dark:bg-neutral-800/90 border border-black/10 dark:border-white/10 lg:hidden w-10 h-10 flex items-center justify-center rounded-full active:scale-95 transition-transform touch-manipulation"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Pure CSS Mobile Menu: Framer motion රහිතව CPU එකට බරක් නොවී Instant වැඩ කරයි */}
      <div
        className={cn(
          'lg:hidden transition-all duration-200 ease-in-out overflow-hidden mt-2 mx-4 rounded-3xl bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 shadow-2xl',
          mobileOpen
            ? 'max-h-[80vh] opacity-100 pointer-events-auto py-4'
            : 'max-h-0 opacity-0 pointer-events-none py-0'
        )}
      >
        <div className="flex flex-col px-4 gap-1 max-h-[70vh] overflow-y-auto scrollbar-hide">
          <p className="px-3.5 pt-2 pb-1.5 text-xs font-semibold uppercase tracking-widest text-cherry/60 dark:text-gold/60">
            Categories
          </p>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/vendors?category=${cat.slug}`}
              className="px-3.5 py-2.5 rounded-xl text-sm leading-snug hover:bg-cherry/5 dark:hover:bg-gold/10 active:bg-cherry/10"
            >
              {cat.name}
            </Link>
          ))}
          <div className="h-px bg-black/10 dark:bg-white/10 my-2" />
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2"
            >
              {link.href === '/favorites' && <Heart size={15} />}
              {link.label}
            </Link>
          ))}
          {role === 'vendor' && (
            <Link href="/dashboard" className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2">
              <LayoutDashboard size={15} />
              Vendor Dashboard
            </Link>
          )}
          {role === 'admin' && (
            <Link href="/admin" className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2">
              <ShieldCheck size={15} />
              Admin Panel
            </Link>
          )}
          <div className="h-px bg-black/10 dark:bg-white/10 my-2" />
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-cherry/5 dark:hover:bg-gold/10 flex items-center gap-2 disabled:opacity-60"
            >
              <LogOut size={15} />
              {loggingOut ? 'Logging out...' : 'Log Out'}
            </button>
          ) : (
            <Link href="/login" className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-cherry/5 dark:hover:bg-gold/10">
              Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}