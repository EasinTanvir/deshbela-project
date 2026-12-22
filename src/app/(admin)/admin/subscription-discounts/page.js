import DiscountDesk from "@/components/pages/adminSubscriptions/DiscountDesk";

export const metadata = {
  title: "Subscription discounts",
  robots: { index: false },
};

export default function DiscountsPage({ searchParams }) {
  return <DiscountDesk searchParams={searchParams} />;
}
