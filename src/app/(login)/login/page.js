import Login from "@/components/pages/login/Login";

export const metadata = {
  title: "Log in",
  description: "Log in to your DESHBELA account.",
  alternates: { canonical: "/login" },
};

export default async function LoginPage({ searchParams }) {
  const { from } = await searchParams;
  return <Login from={typeof from === "string" ? from : ""} />;
}
