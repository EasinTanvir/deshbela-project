import AdManager from "@/components/pages/admin/AdManager";
import AdminShell from "@/components/pages/admin/AdminShell";

export default function BannerAds({ searchParams }) {
  return (
    <AdminShell title="Banner ads" href="/admin/ads">
      <AdManager searchParams={searchParams} />
    </AdminShell>
  );
}
