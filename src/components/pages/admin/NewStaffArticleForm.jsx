import StaffArticleForm from "@/components/pages/admin/StaffArticleForm";
import { getStaffArticleFormOptions } from "@/lib/adminArticleData";
import { requireEditor } from "@/lib/currentUser";

export default async function NewStaffArticleForm() {
  const user = await requireEditor();
  const options = await getStaffArticleFormOptions();

  return (
    <div className="max-w-3xl">
      <StaffArticleForm
        options={options}
        initialValues={{
          title: "",
          slug: "",
          categoryId: "",
          summary: "",
          body: "",
          metaTitle: "",
          photoId: "",
          tagIds: [],
          authorIds: [user.id],
          isFeatured: false,
          isBreaking: false,
          publishMode: "draft",
          scheduledAt: "",
        }}
      />
    </div>
  );
}
