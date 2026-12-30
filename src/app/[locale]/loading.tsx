export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="min-h-dvh bg-slate-50 px-4 py-8 sm:px-6 lg:px-8"
    >
      <span className="sr-only">กำลังโหลดข้อมูล...</span>

      <div className="mx-auto max-w-7xl animate-pulse space-y-8">
        {/* Hero / Header Skeleton */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto h-7 w-36 rounded-full bg-emerald-100/70" />
          <div className="mx-auto mt-4 h-10 w-3/4 max-w-lg rounded-2xl bg-slate-200/90" />
          <div className="mx-auto mt-3 h-5 w-1/2 max-w-sm rounded-xl bg-slate-200/60" />
        </div>

        {/* Quick Filter / Category Chips Skeleton */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-9 w-24 rounded-full bg-slate-200/70"
            />
          ))}
        </div>

        {/* Sponsor Banner Slot Placeholder (CLS-safe) */}
        <div className="mx-auto my-6 h-28 max-w-5xl rounded-2xl border border-slate-200/80 bg-slate-100/80 p-4">
          <div className="flex items-center justify-between">
            <div className="h-4 w-28 rounded bg-slate-200/80" />
            <div className="h-3 w-20 rounded bg-slate-200/60" />
          </div>
          <div className="mt-4 h-10 w-1/3 rounded-lg bg-slate-200/50" />
        </div>

        {/* Content Cards Grid (Comfortable Pro-Shop Card Skeleton) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div>
                {/* Product Image Area */}
                <div className="mb-4 aspect-[4/3] w-full rounded-xl bg-slate-100" />

                {/* Brand & Title */}
                <div className="mb-2 h-4 w-20 rounded bg-slate-200/70" />
                <div className="mb-3 h-6 w-3/4 rounded bg-slate-200" />

                {/* Spec Indicator Bars */}
                <div className="space-y-2 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-3 w-16 rounded bg-slate-100" />
                    <div className="h-2 flex-1 rounded-full bg-slate-100" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-3 w-16 rounded bg-slate-100" />
                    <div className="h-2 flex-1 rounded-full bg-slate-100" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-3 w-16 rounded bg-slate-100" />
                    <div className="h-2 flex-1 rounded-full bg-slate-100" />
                  </div>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="h-6 w-24 rounded bg-slate-200" />
                <div className="h-10 w-28 rounded-xl bg-emerald-600/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
