import Tags from "@/components/pages/admin/Tags";

export const metadata = {
  title: "Tags",
  robots: { index: false },
};

export default function TagsPage({ searchParams }) {
  return <Tags searchParams={searchParams} />;
}
