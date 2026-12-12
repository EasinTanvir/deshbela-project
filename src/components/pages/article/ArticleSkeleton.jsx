import Container from "@/components/common/Container";
import Skeleton from "@/components/common/Skeleton";

export default function ArticleSkeleton() {
  return (
    <Container className="mt-6">
      <p role="status" className="sr-only">
        Loading...
      </p>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="space-y-4 lg:col-span-8 lg:pr-8">
          <Skeleton className="h-3 w-48" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="aspect-[16/9] w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <div className="space-y-5 lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </div>
    </Container>
  );
}
