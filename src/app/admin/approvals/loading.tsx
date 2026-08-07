// File: src/app/admin/approvals/loading.tsx
export default function AdminApprovalsLoading() {
  return (
    <div className="space-y-5">
      <div className="skeleton rounded-3xl h-24" />
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="skeleton rounded-3xl h-48" />
      ))}
    </div>
  );
}