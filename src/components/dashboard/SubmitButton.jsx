import { LoaderCircle } from "lucide-react";

const looks = {
  primary: "bg-primary text-paper hover:bg-primary-dark",
  plain: "border border-line bg-paper text-ink hover:bg-desk",
};

export default function SubmitButton({ pending, busy = pending, look = "primary", children, ...props }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-70 ${looks[look]}`}
      {...props}
    >
      {busy && <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />}
      {busy ? "Saving..." : children}
    </button>
  );
}
