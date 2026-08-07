// File: src/app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-8">
        <div className="skeleton h-3 w-32 rounded mb-3" />
        <div className="skeleton h-10 w-72 rounded-xl" />
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="skeleton rounded-3xl lg:w-64 shrink-0 h-64" />
        <div className="skeleton flex-1 rounded-3xl h-96" />
      </div>
    </div>
  );
}