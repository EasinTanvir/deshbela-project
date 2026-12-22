import AdScriptEditor from "@/components/pages/admin/AdScriptEditor";

export const metadata = {
  title: "New ad script",
  robots: { index: false },
};

export default function NewAdScriptPage() {
  return <AdScriptEditor />;
}
