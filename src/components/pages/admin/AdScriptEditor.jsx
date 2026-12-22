import { notFound } from "next/navigation";
import AdScriptForm from "@/components/pages/admin/AdScriptForm";
import { getAdScript } from "@/lib/adScriptData";
import { requireEditor } from "@/lib/currentUser";

const emptyScript = { name: "", code: "", size: "leaderboard", pages: ["all"], status: "ACTIVE" };

export default async function AdScriptEditor({ params }) {
  await requireEditor();
  if (!params) return <AdScriptForm initialValues={emptyScript} />;

  const { id } = await params;
  const script = await getAdScript(id);
  if (!script) notFound();

  return <AdScriptForm scriptId={script.id} initialValues={script} />;
}
