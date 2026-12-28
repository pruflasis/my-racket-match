export function ResultsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Title skeleton */}
      <div className="mx-auto max-w-3xl text-center space-y-3">
        <div className="mx-auto h-6 w-36 rounded-full bg-slate-200" />
        <div className="mx-auto h-10 w-3/4 rounded-xl bg-slate-200" />
        <div className="mx-auto h-4 w-1/2 rounded-md bg-slate-200" />
      </div>

      {/* Grid skeleton */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-[460px] rounded-3xl bg-slate-200" />
        <div className="h-[460px] rounded-3xl bg-slate-200" />
        <div className="h-[460px] rounded-3xl bg-slate-200" />
      </div>

      {/* Bottom section skeleton */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-80 rounded-3xl bg-slate-200" />
        <div className="h-80 rounded-3xl bg-slate-200" />
      </div>
    </div>
  );
}
