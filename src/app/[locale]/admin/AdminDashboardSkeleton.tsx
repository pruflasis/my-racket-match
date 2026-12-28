export function AdminDashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between border-b border-slate-200/80 pb-6 dark:border-slate-800">
        <div className="space-y-2">
          <div className="h-6 w-48 rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-32 rounded-md bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-8 w-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
