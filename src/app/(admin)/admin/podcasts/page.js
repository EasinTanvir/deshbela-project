import PodcastManager from "@/components/pages/admin/PodcastManager";

export const metadata = {
  title: "Podcasts",
  robots: { index: false },
};

export default function PodcastsPage({ searchParams }) {
  return <PodcastManager searchParams={searchParams} />;
}
