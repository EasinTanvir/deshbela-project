import AdScriptEditor from "@/components/pages/admin/AdScriptEditor";

export const metadata = {
  title: "Edit ad script",
  robots: { index: false },
};

export default function EditAdScriptPage({ params }) {
  return <AdScriptEditor params={params} />;
}
