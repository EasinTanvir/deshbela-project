import EditArticle from "@/components/pages/reporter/EditArticle";

export const metadata = {
  title: "My article",
  robots: { index: false },
};

export default function EditArticlePage({ params }) {
  return <EditArticle params={params} />;
}
