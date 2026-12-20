import Link from "next/link";

export default function ChatLinks({ links, onNavigate }) {
  if (links.length === 0) return null;

  return (
    <ul className="mt-2 space-y-2">
      {links.map((link) => (
        <li key={link.href} className="border-l-2 border-brand pl-3">
          <Link href={link.href} onClick={onNavigate} className="font-serif text-sm font-semibold leading-snug text-ink hover:underline">
            {link.label}
          </Link>
          {link.note && <p className="text-xs text-muted">{link.note}</p>}
        </li>
      ))}
    </ul>
  );
}
