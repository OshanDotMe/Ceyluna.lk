// File: src/app/admin/loading.tsx
export default function AdminLoading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 animate-pulse">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="glass rounded-3xl p-6 h-36" />
      ))}
    </div>
  );
}