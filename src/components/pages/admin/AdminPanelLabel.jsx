import { getCurrentUser, isAdmin } from "@/lib/currentUser";

export default async function AdminPanelLabel() {
  const user = await getCurrentUser();
  return user && !isAdmin(user) ? "Editor panel" : "Admin panel";
}
