export function GearCatalogSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
      <div className="mx-auto max-w-md h-8 bg-slate-200 rounded-xl" />
      <div className="mx-auto mt-3 max-w-sm h-4 bg-slate-100 rounded-lg" />
      <div className="mt-8 h-28 bg-slate-200 rounded-2xl" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-80 bg-slate-100 rounded-2xl border border-slate-200" />
        ))}
      </div>
    </div>
  );
}
