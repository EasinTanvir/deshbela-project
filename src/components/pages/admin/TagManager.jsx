import SectionTitle from "@/components/common/SectionTitle";
import TagForm from "@/components/pages/admin/TagForm";
import TagTable from "@/components/pages/admin/TagTable";
import { requireEditor } from "@/lib/currentUser";
import { getTag, getTagsWithUse } from "@/lib/taxonomyData";

export default async function TagManager({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const [tags, editing] = await Promise.all([
    getTagsWithUse(),
    typeof params.edit === "string" ? getTag(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title={editing ? `Edit ${editing.name}` : "Add a tag"} />
        <TagForm key={editing ? editing.id : "new"} tag={editing} />
      </section>

      <section>
        <SectionTitle title={`All tags (${tags.length})`} />
        <p className="mb-4 text-sm text-muted">Deleting a tag removes it from every article that uses it.</p>
        <TagTable tags={tags} />
      </section>
    </div>
  );
}
