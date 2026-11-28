import Backups from "@/components/pages/admin/Backups";

export const metadata = {
  title: "Backups",
  robots: { index: false },
};

export default function BackupsPage({ searchParams }) {
  return <Backups searchParams={searchParams} />;
}
