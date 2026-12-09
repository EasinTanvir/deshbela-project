import SectionTitle from "@/components/common/SectionTitle";
import CategoryForm from "@/components/pages/admin/CategoryForm";
import CategoryList from "@/components/pages/admin/CategoryList";
import { requireAdmin } from "@/lib/currentUser";
import { getCategory, getCategoryTree } from "@/lib/taxonomyData";

export default async function CategoryManager({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [tree, editing] = await Promise.all([
    getCategoryTree(),
    typeof params.edit === "string" ? getCategory(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title={editing ? `Edit ${editing.name}` : "Add a section"} />
        <CategoryForm key={editing ? editing.id : "new"} category={editing} mainSections={tree} />
      </section>

      <section>
        <SectionTitle title="All sections" />
        <p className="mb-4 text-sm text-muted">A section with articles or sub-sections can not be deleted.</p>
        <CategoryList tree={tree} />
      </section>
    </div>
  );
}
