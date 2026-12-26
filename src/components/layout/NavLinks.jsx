import Link from "next/link";

export default function NavLinks({ categories, extraLinks, activePath = "" }) {
  const linkClass = (href) =>
    `block whitespace-nowrap px-2 py-5 2xl:px-3 [:lang(bn)_&]:px-3 hover:text-brand ${activePath === href ? "text-brand" : "text-ink"}`;

  return (
    <ul className="mx-auto flex w-max items-center text-[13px] font-semibold [:lang(bn)_&]:text-[15px] uppercase tracking-wide">
      <li>
        <Link href="/" className={linkClass("/")}>
          Home
        </Link>
      </li>
      {categories.map((category) => (
        <li key={category.id}>
          <Link href={`/category/${category.slug}`} className={linkClass(`/category/${category.slug}`)}>
            {category.name}
          </Link>
        </li>
      ))}
      {extraLinks.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={linkClass(link.href)}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
