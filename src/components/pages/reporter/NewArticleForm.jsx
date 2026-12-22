import { saveNewArticle } from "@/actions/reporter/articleActions";
import ArticleForm from "@/components/pages/reporter/ArticleForm";
import { requireReporter } from "@/lib/currentUser";
import { getArticleFormOptions } from "@/lib/reporterData";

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
  const options = await getArticleFormOptions(user.id);

  return <ArticleForm action={saveNewArticle} initialValues={emptyArticle} options={options} />;
}
