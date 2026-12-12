import { Suspense } from "react";
import Home from "@/components/pages/home/Home";
import HomeSkeleton from "@/components/pages/home/HomeSkeleton";

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Home />
    </Suspense>
  );
}
