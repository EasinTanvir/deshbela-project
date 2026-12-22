import DashboardCard from "@/components/dashboard/DashboardCard";
import DiscountForm from "@/components/pages/adminSubscriptions/DiscountForm";
import DiscountList from "@/components/pages/adminSubscriptions/DiscountList";
import { requireEditor } from "@/lib/currentUser";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import { getDiscounts } from "@/lib/subscription/discountData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

const WEEK = 7 * 24 * 60 * 60 * 1000;

function formValues(discount) {
  if (discount) {
    return {
      title: discount.title,
      kind: discount.kind,
      amount: String(discount.amount),
      plan: discount.plan,
      startsAt: isoToDhakaInput(discount.startsAt),
      endsAt: isoToDhakaInput(discount.endsAt),
    };
  }
  const now = new Date();
  return {
    title: "",
    kind: "PERCENT",
    amount: "",
    plan: "ALL",
    startsAt: isoToDhakaInput(now.toISOString()),
    endsAt: isoToDhakaInput(new Date(now.getTime() + WEEK).toISOString()),
  };
}

export default async function DiscountDesk({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const [discounts, settings] = await Promise.all([getDiscounts(), getSubscriptionSettings()]);
  const editing = typeof params.edit === "string" ? discounts.find((item) => item.id === params.edit) || null : null;

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <section className="min-w-0 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">Offers</h2>
          <p className="text-sm text-muted">
            When more than one offer is running, reporters get the one that saves them the most. The price never drops below 10 taka.
          </p>
        </div>
        <DiscountList discounts={discounts} />
      </section>

      <DashboardCard title={editing ? `Edit "${editing.title}"` : "Add a discount"}>
        <DiscountForm key={editing ? editing.id : "new"} discount={editing} initialValues={formValues(editing)} settings={settings} />
      </DashboardCard>
    </div>
  );
}
