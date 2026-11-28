import PageManager from "@/components/pages/admin/PageManager";

export const metadata = {
  title: "Website pages",
  robots: { index: false },
};

export default function WebsitePagesPage({ searchParams }) {
  return <PageManager searchParams={searchParams} />;
}
