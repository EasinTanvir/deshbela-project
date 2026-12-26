import Link from "next/link";

export default function CategoryHeader({ category }) {
  const { mainCategory, subCategories } = category;
  const sectionLinks = [mainCategory, ...subCategories];

  return (
    <header className="mt-4 border-y-4 border-double border-ink py-4 text-center">
      <h1 className="font-serif text-2xl font-bold leading-tight text-ink md:text-3xl">{category.name}</h1>

      {subCategories.length > 0 && (
        <nav aria-label={`${mainCategory.name} sections`} className="mt-4">
          <ul className="flex flex-wrap justify-center text-xs font-semibold uppercase tracking-wider">
            {sectionLinks.map((item) => {
              const isActive = item.id === category.id;
              const label = item.id === mainCategory.id ? `All ${mainCategory.name}` : item.name;

              return (
                <li key={item.id} className="border-l border-line px-4 first:border-l-0">
                  <Link
                    href={`/category/${item.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    className={isActive ? "text-brand underline decoration-2 underline-offset-4" : "text-ink hover:underline"}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
