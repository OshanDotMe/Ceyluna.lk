// File: src/app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 animate-pulse">
      <div className="mb-8">
        <div className="h-3 w-32 bg-cherry/20 dark:bg-gold/20 rounded mb-3" />
        <div className="h-10 w-72 bg-white/30 dark:bg-white/5 rounded-xl" />
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="glass rounded-3xl lg:w-64 shrink-0 h-64" />
        <div className="flex-1 glass rounded-3xl h-96" />
      </div>
    </div>
  );
}