// File: src/app/vendors/loading.tsx
export default function VendorsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 animate-pulse">
      <div className="mb-10">
        <div className="h-3 w-24 bg-cherry/20 dark:bg-gold/20 rounded mb-3" />
        <div className="h-10 w-64 bg-white/30 dark:bg-white/5 rounded-xl mb-2" />
        <div className="h-4 w-40 bg-white/20 dark:bg-white/5 rounded" />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="hidden lg:block w-72 shrink-0">
          <div className="glass rounded-3xl h-96" />
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-3xl overflow-hidden">
              <div className="h-52 bg-white/20 dark:bg-white/5" />
              <div className="p-5 space-y-2">
                <div className="h-5 w-3/4 bg-white/30 dark:bg-white/10 rounded" />
                <div className="h-4 w-full bg-white/20 dark:bg-white/5 rounded" />
                <div className="h-4 w-1/2 bg-white/20 dark:bg-white/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}