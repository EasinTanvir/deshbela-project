import LoginLinks from "@/components/layout/LoginLinks";
import UserMenu from "@/components/layout/UserMenu";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";

const VIEW_LABELS = {
  "role-admin": "View administrator",
  "role-editor": "View editor",
  "role-reporter": "View reporter",
};

export default async function AccountLinks() {
  const user = await getCurrentUser();
  if (!user) return <LoginLinks />;

  return <UserMenu name={user.name} href={homePathFor(user)} viewLabel={VIEW_LABELS[user.roleId] || "View profile"} />;
}
