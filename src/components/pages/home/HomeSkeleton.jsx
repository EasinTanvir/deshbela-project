import CardSkeleton from "@/components/common/CardSkeleton";
import Container from "@/components/common/Container";
import Skeleton from "@/components/common/Skeleton";

export default function HomeSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading...
      </p>
      <Container className="mt-4">
        <Skeleton className="h-8 w-full" />
      </Container>

      <Container className="mt-6 grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-0">
        <div className="space-y-4 md:col-span-2 lg:order-2 lg:col-span-6 lg:border-x lg:border-line lg:px-6">
          <Skeleton className="aspect-[16/10] w-full" />
          <Skeleton className="mx-auto h-8 w-5/6" />
          <Skeleton className="mx-auto h-4 w-2/3" />
        </div>
        <div className="space-y-4 lg:order-1 lg:col-span-3 lg:pr-6">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="aspect-[3/2] w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-5 w-full" />
        </div>
        <div className="space-y-5 lg:order-3 lg:col-span-3 lg:pl-6">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </Container>

      <Container className="mt-10">
        <Skeleton className="h-20 w-full" />
      </Container>

      <Container className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </Container>

      <Container className="mt-12">
        <Skeleton className="h-6 w-40" />
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </Container>
    </>
  );
}
