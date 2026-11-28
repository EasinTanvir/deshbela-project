import UserManager from "@/components/pages/admin/UserManager";

export const metadata = {
  title: "Users and roles",
  robots: { index: false },
};

export default function UsersPage({ searchParams }) {
  return <UserManager searchParams={searchParams} />;
}
