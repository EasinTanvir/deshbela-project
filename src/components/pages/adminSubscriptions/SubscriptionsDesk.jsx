import { CalendarClock, Crown, Receipt, Wallet } from "lucide-react";
import StatCard from "@/components/common/StatCard";
import DashboardCard from "@/components/dashboard/DashboardCard";
import PriceForm from "@/components/pages/adminSubscriptions/PriceForm";
import SubscriberFilters from "@/components/pages/adminSubscriptions/SubscriberFilters";
import SubscriberTable from "@/components/pages/adminSubscriptions/SubscriberTable";
import SubscriptionSwitch from "@/components/pages/adminSubscriptions/SubscriptionSwitch";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { getSubscribers, getSubscriptionStats } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

const STATUSES = ["active", "ending", "ended", "all"];

export default async function SubscriptionsDesk({ searchParams }) {
  const user = await requireEditor();
  const canManage = isAdmin(user);
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const status = STATUSES.includes(params.status) ? params.status : "active";

  const [settings, stats, subscribers] = await Promise.all([getSubscriptionSettings(), getSubscriptionStats(), getSubscribers({ query, status })]);

  return (
    <div className="space-y-8">
      {canManage && (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <SubscriptionSwitch settings={settings} activeCount={stats.active} />
            <DashboardCard title="Plan prices">
              <PriceForm settings={settings} />
            </DashboardCard>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Active subscribers" value={stats.active} icon={Crown} note={`${stats.monthly} monthly · ${stats.yearly} yearly`} />
            <StatCard label="Ending in 7 days" value={stats.ending} icon={CalendarClock} note={`${stats.ended} plans have ended`} href="/admin/subscriptions?status=ending" />
            <StatCard label="Paid invoices" value={stats.paidCount} icon={Receipt} note="All time" href="/admin/subscription-payments" />
            <StatCard label="Income this month" value={formatTaka(stats.revenueThisMonth)} icon={Wallet} note={`${formatTaka(stats.revenueTotal)} in total`} href="/admin/subscription-payments" />
          </div>
        </>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-ink">Subscribed reporters</h2>
        <SubscriberFilters query={query} status={status} />
        <SubscriberTable subscribers={subscribers} query={query} />
      </section>
    </div>
  );
}
