import Skeleton from "@/components/common/Skeleton";

export default function CardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-[3/2] w-full" />
      <Skeleton className="h-3 w-1/4" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-3/4" />
    </div>
  );
}
