import CategoryManager from "@/components/pages/admin/CategoryManager";

export const metadata = {
  title: "Categories",
  robots: { index: false },
};

export default function CategoriesPage({ searchParams }) {
  return <CategoryManager searchParams={searchParams} />;
}
