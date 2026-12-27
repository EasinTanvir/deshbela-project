import UserDetails from "@/components/pages/admin/UserDetails";

export const metadata = {
  title: "User",
  robots: { index: false },
};

export default async function UserPage({ params }) {
  const { id } = await params;
  return <UserDetails userId={id} />;
}
