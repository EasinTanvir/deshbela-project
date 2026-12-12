import CardSkeleton from "@/components/common/CardSkeleton";
import Container from "@/components/common/Container";
import Skeleton from "@/components/common/Skeleton";

export default function PageLoading() {
  return (
    <Container className="mt-6">
      <p role="status" className="sr-only">
        Loading...
      </p>
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-4 h-9 w-1/2 max-w-sm" />
      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="space-y-4 lg:col-span-8 lg:pr-8">
          <Skeleton className="aspect-[16/9] w-full" />
          <Skeleton className="h-7 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-line lg:pl-8">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </Container>
  );
}
