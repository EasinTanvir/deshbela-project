import Skeleton from "@/components/common/Skeleton";

export default function DashboardLoading({ withTitle = true }) {
  return (
    <div>
      <p role="status" className="sr-only">
        Loading...
      </p>
      {withTitle && (
        <div className="mb-8 border-b border-line pb-5">
          <Skeleton className="h-3 w-32 rounded" />
          <Skeleton className="mt-3 h-7 w-64 rounded" />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="rounded-xl border border-line p-5">
            <Skeleton className="h-3 w-20 rounded" />
            <Skeleton className="mt-4 h-7 w-12 rounded" />
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-line">
        <div className="border-b border-line px-5 py-4">
          <Skeleton className="h-4 w-40 rounded" />
        </div>
        <div className="space-y-4 p-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center gap-4">
              <Skeleton className="h-10 w-14 shrink-0 rounded" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-3/4 rounded" />
                <Skeleton className="h-3 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
