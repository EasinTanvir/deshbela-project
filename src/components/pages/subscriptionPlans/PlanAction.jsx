import Link from "next/link";
import { getCurrentUser, homePathFor } from "@/lib/currentUser";
import { isSubscribed } from "@/lib/subscription/subscriptionData";

const primary = "block w-full bg-ink px-5 py-3 text-center text-sm font-semibold uppercase tracking-wider text-paper hover:bg-brand";

export default async function PlanAction({ paused }) {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <Link href="/login?from=/reporter/subscription" className={primary}>
        Log in as a reporter
      </Link>
    );
  }

  if (user.roleId === "role-editor" || user.roleId === "role-admin") {
    return (
      <Link href={homePathFor(user)} className={primary}>
        Staff already have these tools
      </Link>
    );
  }

  if (user.roleId !== "role-reporter") {
    return (
      <Link href="/become-a-reporter" className={primary}>
        Become a reporter first
      </Link>
    );
  }

  if (await isSubscribed(user.id)) {
    return (
      <Link href="/reporter/subscription" className={primary}>
        You already have a plan
      </Link>
    );
  }

  return (
    <Link href="/reporter/subscription" className={primary}>
      {paused ? "See your desk" : "Choose this plan"}
    </Link>
  );
}
