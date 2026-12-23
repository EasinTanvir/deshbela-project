import { notFound } from "next/navigation";
import AdSlot from "@/components/common/AdSlot";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import RankedNewsList from "@/components/common/RankedNewsList";
import CategoryHeader from "@/components/pages/category/CategoryHeader";
import CategoryLead from "@/components/pages/category/CategoryLead";
import CategoryNewsList from "@/components/pages/category/CategoryNewsList";
import OtherSections from "@/components/pages/category/OtherSections";
import { getCategoryBySlug, getCategoryNews, getMostReadInCategory, getNewsFromOtherSections } from "@/lib/categoryData";

const SIDE_COUNT = 2;

export default async function Category({ slug }) {
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [news, mostRead, otherNews] = await Promise.all([
    getCategoryNews(category.id),
    getMostReadInCategory(category.id),
    getNewsFromOtherSections(category.mainCategory.id, 10),
  ]);

  const leadArticle = news[0];
  const ownSide = news.slice(1, 1 + SIDE_COUNT);
  const fillers = otherNews.slice(0, SIDE_COUNT - ownSide.length);
  const sideArticles = [...ownSide, ...fillers];
  const moreArticles = news.slice(1 + SIDE_COUNT);
  const otherSections = otherNews.slice(fillers.length, fillers.length + 8);

  const breadcrumbItems = [];
  if (category.parentCategory) {
    breadcrumbItems.push({ label: category.parentCategory.name, href: `/category/${category.parentCategory.slug}` });
  }
  breadcrumbItems.push({ label: category.name, href: `/category/${category.slug}` });

  return (
    <Container className="mt-6">
      <Breadcrumb items={breadcrumbItems} />
      <CategoryHeader category={category} />

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="min-w-0 space-y-10 lg:col-span-9 lg:pr-8">
          {leadArticle ? (
            <CategoryLead leadArticle={leadArticle} sideArticles={sideArticles} />
          ) : (
            <p className="border-y border-line py-10 text-center text-muted">No news in this section yet.</p>
          )}
          <CategoryNewsList articles={moreArticles} />
        </div>

        <aside className="space-y-10 lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
          <div className="flex justify-center empty:hidden">
            <AdSlot size="rectangle" page="category" />
          </div>
          <RankedNewsList title={`Most Read in ${category.name}`} articles={mostRead} />
        </aside>
      </div>

      <div className="mt-10">
        <OtherSections articles={otherSections} />
      </div>
    </Container>
  );
}
