import TagManager from "@/components/pages/admin/TagManager";

export const metadata = {
  title: "Tags",
  robots: { index: false },
};

export default function TagsPage({ searchParams }) {
  return <TagManager searchParams={searchParams} />;
}
