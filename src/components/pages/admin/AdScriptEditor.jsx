import { notFound } from "next/navigation";
import AdScriptForm from "@/components/pages/admin/AdScriptForm";
import { getAdScript, getShowingAdScripts } from "@/lib/adScriptData";
import { requireEditor } from "@/lib/currentUser";

const emptyScript = { name: "", code: "", page: "home", position: "side", adCount: 1, everyParagraphs: 1, status: "ACTIVE" };

export default async function AdScriptEditor({ params }) {
  await requireEditor();
  const showing = await getShowingAdScripts();
  if (!params) return <AdScriptForm initialValues={emptyScript} showing={showing} />;

  const { id } = await params;
  const script = await getAdScript(id);
  if (!script) notFound();

  return <AdScriptForm scriptId={script.id} initialValues={script} showing={showing} />;
}
