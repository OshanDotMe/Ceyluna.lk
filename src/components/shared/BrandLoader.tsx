// File: src/components/shared/BrandLoader.tsx
export default function BrandLoader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6">
      {/* Concentric ring spinner in cherry + gold */}
      <div className="relative w-20 h-20 mb-8">
        <div className="absolute inset-0 rounded-full border-[3px] border-cherry/15 dark:border-gold/15" />
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-cherry dark:border-t-gold animate-spin" />
        <div
          className="absolute inset-2 rounded-full border-[3px] border-transparent border-t-gold dark:border-t-cherry animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '1.4s' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-cherry dark:bg-gold animate-pulse" />
        </div>
      </div>

      {/* Pulsing wordmark */}
      <p className="font-heading text-2xl md:text-3xl font-semibold text-gradient-cherry dark:text-gradient-gold animate-pulse heading-safe">
        Femmora Weddings
      </p>
      <p className="text-xs uppercase tracking-widest text-obsidian/40 dark:text-ivory/40 mt-2">
        Loading your experience
      </p>
    </div>
  );
}