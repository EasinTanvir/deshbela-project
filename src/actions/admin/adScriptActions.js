"use server";

import { revalidatePath, updateTag } from "next/cache";
import { AD_SCRIPTS_TAG, deleteAdScript, findShowingInPlace, getAdScript, saveAdScript, setAdScriptStatus } from "@/lib/adScriptData";
import { checkAdScript, readAdScriptForm } from "@/lib/adScriptForm";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isEditorOrAdmin(user));
}

function refreshAds() {
  updateTag(AD_SCRIPTS_TAG);
  revalidatePath("/admin/ad-scripts");
}

export async function saveAdScriptForm(formData) {
  if (!(await isAllowed())) return { status: "error", message: "Please log in again as an editor." };

  const scriptId = formData.get("scriptId");
  if (typeof scriptId === "string" && scriptId !== "" && !(await getAdScript(scriptId))) {
    return { status: "error", message: "This ad script was not found." };
  }

  const values = readAdScriptForm(formData);
  const errors = checkAdScript(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  if (values.status === "ACTIVE") {
    const taken = await findShowingInPlace(values.page, values.position, typeof scriptId === "string" ? scriptId : "");
    if (taken) {
      return { status: "error", message: `"${taken.name}" is already showing here. Pause it first.`, errors: { position: "This place already has an ad." }, values };
    }
  }

  await saveAdScript(typeof scriptId === "string" ? scriptId : "", values, new Date().toISOString());
  refreshAds();

  return { status: "success", message: "Ad script saved.", errors: {}, redirectTo: "/admin/ad-scripts" };
}

export async function toggleAdScript(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const script = await getAdScript(String(formData.get("scriptId") || ""));
  if (!script) return { status: "error", message: "This ad script was not found." };

  const status = script.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
  if (status === "ACTIVE") {
    const taken = await findShowingInPlace(script.page, script.position, script.id);
    if (taken) return { status: "error", message: `"${taken.name}" is already showing here. Pause it first.` };
  }
  await setAdScriptStatus(script.id, status);
  refreshAds();

  return { status: "success", message: status === "ACTIVE" ? "The script is showing again." : "The script is paused." };
}

export async function removeAdScript(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const script = await getAdScript(String(formData.get("scriptId") || ""));
  if (!script) return { status: "error", message: "This ad script was not found." };

  await deleteAdScript(script.id);
  refreshAds();

  return { status: "success", message: "Ad script deleted." };
}
