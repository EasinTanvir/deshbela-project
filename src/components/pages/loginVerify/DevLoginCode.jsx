import { cookies } from "next/headers";
import { DEV_CODE_COOKIE } from "@/lib/loginCode";

export default async function DevLoginCode() {
  if (process.env.NODE_ENV === "production") return null;

  const cookieStore = await cookies();
  const code = cookieStore.get(DEV_CODE_COOKIE)?.value;
  if (!code) return null;

  return (
    <p className="mb-5 border border-dashed border-line bg-surface px-4 py-3 text-sm text-muted">
      Test mode, email is not sent yet. Your code is{" "}
      <strong className="font-serif text-lg tracking-widest text-ink">{code}</strong>
    </p>
  );
}
