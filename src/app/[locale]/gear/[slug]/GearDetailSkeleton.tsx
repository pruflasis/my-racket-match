export function GearDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-4 w-40 bg-slate-200 rounded-md" />
      <div className="mt-4 h-96 bg-slate-100 rounded-3xl" />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 h-80 bg-slate-100 rounded-2xl" />
        <div className="lg:col-span-7 h-80 bg-slate-100 rounded-2xl" />
      </div>
    </div>
  );
}
