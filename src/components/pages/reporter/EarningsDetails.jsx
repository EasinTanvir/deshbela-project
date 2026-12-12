import SectionTitle from "@/components/common/SectionTitle";
import EarningsPanel from "@/components/pages/reporter/EarningsPanel";
import PaymentHelp from "@/components/pages/reporter/PaymentHelp";
import PaymentRecords from "@/components/pages/reporter/PaymentRecords";
import { requireReporter } from "@/lib/currentUser";
import { getPayouts } from "@/lib/earningsData";
import { getPerformance } from "@/lib/reporterData";
import { getSiteConfig } from "@/lib/siteData";

export default async function EarningsDetails() {
  const user = await requireReporter();
  const [performance, payouts, site] = await Promise.all([getPerformance(user.id), getPayouts(user.id), getSiteConfig()]);

  return (
    <div className="space-y-10">
      <EarningsPanel performance={performance} />

      <section>
        <SectionTitle title="Payments you received" />
        <PaymentRecords payouts={payouts} total={performance.paid} />
      </section>

      <section>
        <SectionTitle title="Questions about a payment?" />
        <PaymentHelp contact={site.contact} reporterName={user.name} />
      </section>
    </div>
  );
}
