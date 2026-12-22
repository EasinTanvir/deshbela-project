import { saveNewArticle } from "@/actions/reporter/articleActions";
import ArticleForm from "@/components/pages/reporter/ArticleForm";
import { requireReporter } from "@/lib/currentUser";
import { getArticleFormOptions } from "@/lib/reporterData";
import { canUseAiTools } from "@/lib/subscription/access";

const emptyArticle = {
  title: "",
  categoryId: "",
  summary: "",
  body: "",
  metaTitle: "",
  photoId: "",
  tagIds: [],
};

export default async function NewArticleForm() {
  const user = await requireReporter();
  const [options, aiTools] = await Promise.all([getArticleFormOptions(user.id), canUseAiTools(user)]);

  return <ArticleForm action={saveNewArticle} initialValues={emptyArticle} options={options} aiTools={aiTools} />;
}
