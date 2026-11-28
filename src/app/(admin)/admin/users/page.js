import Users from "@/components/pages/admin/Users";

export const metadata = {
  title: "Users and roles",
  robots: { index: false },
};

export default function UsersPage({ searchParams }) {
  return <Users searchParams={searchParams} />;
}
