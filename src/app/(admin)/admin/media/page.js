import MediaLibraryDesk from "@/components/pages/admin/MediaLibraryDesk";

export const metadata = {
  title: "Media library",
  robots: { index: false },
};

export default function AdminMediaPage() {
  return <MediaLibraryDesk />;
}
