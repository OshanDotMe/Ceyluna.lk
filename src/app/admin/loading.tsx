// File: src/app/admin/loading.tsx
export default function AdminLoading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="skeleton rounded-3xl h-36" />
      ))}
    </div>
  );
}