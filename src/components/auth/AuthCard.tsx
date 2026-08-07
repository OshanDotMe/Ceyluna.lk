// File: src/components/auth/AuthCard.tsx
import Link from 'next/link';
import Image from 'next/image';

export default function AuthCard({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkHref,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLinkHref: string;
}) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-ivory dark:bg-obsidian">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cherry/10 dark:bg-cherry/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold/10 dark:bg-gold/20 rounded-full blur-[120px]" />
      </div>

      <div className="glass-strong w-full max-w-md rounded-[2rem] p-8 md:p-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="relative w-11 h-11 rounded-full overflow-hidden shadow-luxury shrink-0">
              <Image src="/logo.png" alt="Femmora Weddings" fill sizes="44px" className="object-cover" />
            </div>
            <span className="font-heading text-2xl font-semibold text-gradient-cherry dark:text-gradient-gold heading-safe">
            Femmora Weddings
            </span>
          </Link>
          <h1 className="heading-safe font-heading text-2xl md:text-3xl font-medium mb-2">{title}</h1>
          <p className="text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60">{subtitle}</p>
        </div>

        {children}

        <p className="text-center text-sm leading-relaxed text-obsidian/60 dark:text-ivory/60 mt-6">
          {footerText}{' '}
          <Link href={footerLinkHref} className="text-cherry dark:text-gold font-semibold hover:underline underline-offset-4">
            {footerLinkText}
          </Link>
        </p>
      </div>
    </section>
  );
}