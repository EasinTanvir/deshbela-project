import { isEditorOrAdmin } from "@/lib/currentUser";
import { isSubscribed } from "@/lib/subscription/subscriptionData";

export function isReporter(user) {
  return Boolean(user && user.roleId === "role-reporter");
}

export async function canUseAiTools(user) {
  if (!user) return false;
  if (isEditorOrAdmin(user)) return true;
  return isReporter(user) && (await isSubscribed(user.id));
}

export async function isSubscribedReporter(user) {
  return isReporter(user) && (await isSubscribed(user.id));
}
