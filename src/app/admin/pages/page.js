import WebsitePages from "@/components/pages/admin/WebsitePages";

export const metadata = {
  title: "Website pages",
  robots: { index: false },
};

export default function WebsitePagesPage({ searchParams }) {
  return <WebsitePages searchParams={searchParams} />;
}
