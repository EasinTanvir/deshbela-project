import ApplicationManager from "@/components/pages/admin/ApplicationManager";

export const metadata = {
  title: "Reporter applications",
  robots: { index: false },
};

export default function ApplicationsPage() {
  return <ApplicationManager />;
}
