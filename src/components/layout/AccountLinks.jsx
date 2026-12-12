import LoginLinks from "@/components/layout/LoginLinks";
import UserMenu from "@/components/layout/UserMenu";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";

const DASHBOARD_LABELS = {
  "role-admin": "View administrator",
  "role-editor": "View editor",
  "role-reporter": "View reporter",
};

export default async function AccountLinks() {
  const user = await getCurrentUser();
  if (!user) return <LoginLinks />;

  const dashboardHref = homePathFor(user);
  const showDashboard = dashboardHref !== "/account";

  return (
    <UserMenu
      name={user.name}
      dashboardHref={showDashboard ? dashboardHref : null}
      dashboardLabel={DASHBOARD_LABELS[user.roleId]}
    />
  );
}
