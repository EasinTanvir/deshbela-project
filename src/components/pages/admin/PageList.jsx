import Link from "next/link";
import { formatDay } from "@/lib/formatDate";

export default function PageList({ pages, editingId }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {pages.map((page) => (
        <li key={page.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
          <div className="min-w-0 flex-1">
            <p className={`font-serif text-lg leading-snug ${page.id === editingId ? "font-bold text-brand" : "font-semibold text-ink"}`}>
              {page.title}
            </p>
            <p className="text-xs text-muted">
              /{page.slug} · updated <time dateTime={page.updatedAt}>{formatDay(page.updatedAt)}</time>
            </p>
          </div>
          <div className="flex gap-4 text-sm">
            <Link href={`/admin/pages?edit=${page.id}`} className="font-semibold text-ink hover:underline">
              Edit
            </Link>
            <Link href={`/${page.slug}`} className="text-muted hover:underline">
              View
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
