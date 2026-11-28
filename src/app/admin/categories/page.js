import Categories from "@/components/pages/admin/Categories";

export const metadata = {
  title: "Categories",
  robots: { index: false },
};

export default function CategoriesPage({ searchParams }) {
  return <Categories searchParams={searchParams} />;
}
