import ReporterApplication from "@/components/pages/reporterApplication/ReporterApplication";

export const metadata = {
  title: "Become a reporter",
  description: "Apply to write news for DESHBELA. Tell us about yourself and the stories you want to cover.",
  alternates: { canonical: "/become-a-reporter" },
};

export default function BecomeReporterPage() {
  return <ReporterApplication />;
}
