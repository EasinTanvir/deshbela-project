import Link from "next/link";
import ActionButton from "@/components/common/ActionButton";
import { logOut } from "@/actions/common/logoutActions";
import LoginLinks from "@/components/layout/LoginLinks";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";

export default async function AccountLinks() {
  const user = await getCurrentUser();
  if (!user) return <LoginLinks />;

  return (
    <div className="flex items-center gap-4">
      <Link href={homePathFor(user)} className="font-semibold text-ink hover:underline">
        <span className="sr-only">Logged in as </span>
        {user.name.split(" ")[0]}
      </Link>
      <ActionButton
        action={logOut}
        reload
        className="font-semibold text-muted hover:text-ink hover:underline"
      >
        Log out
      </ActionButton>
    </div>
  );
}
