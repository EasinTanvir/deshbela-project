import EmailReporterButton from "@/components/pages/admin/EmailReporterButton";

export default function UserTools({ user }) {
  if (user.roleId !== "role-reporter") return null;
  return <EmailReporterButton user={user} />;
}
