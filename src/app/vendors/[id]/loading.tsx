// File: src/app/vendors/[id]/loading.tsx
export default function VendorProfileLoading() {
  return (
    <div className="pb-24">
      <div className="skeleton h-[45vh] md:h-[55vh] w-full" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="skeleton relative -mt-20 md:-mt-24 rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row md:items-end gap-6 mb-10">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-neutral-100 dark:bg-white/5 shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-8 w-2/3 bg-neutral-100 dark:bg-white/10 rounded" />
            <div className="h-4 w-1/3 bg-neutral-100 dark:bg-white/5 rounded" />
          </div>
        </div>

        <div className="skeleton rounded-3xl h-40 mb-10" />
        <div className="skeleton rounded-3xl h-64 mb-10" />
        <div className="skeleton rounded-3xl h-48" />
      </div>
    </div>
  );
}