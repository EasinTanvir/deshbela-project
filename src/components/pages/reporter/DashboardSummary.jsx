import SectionTitle from "@/components/common/SectionTitle";
import WelcomeBar from "@/components/dashboard/WelcomeBar";
import ArticleTable from "@/components/pages/reporter/ArticleTable";
import EarningsPanel from "@/components/pages/reporter/EarningsPanel";
import NeedsAttention from "@/components/pages/reporter/NeedsAttention";
import StatusCounts from "@/components/pages/reporter/StatusCounts";
import SubscriptionCard from "@/components/pages/reporter/SubscriptionCard";
import { requireReporter } from "@/lib/currentUser";
import { getPayRate, getPerformance, getRejectedWithFeedback, getReporterArticles, getStatusCounts } from "@/lib/reporterData";
import { getSubscription } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

export default async function DashboardSummary() {
  const user = await requireReporter();
  const [counts, rejected, articles, payRate, performance, subscription, settings] = await Promise.all([
    getStatusCounts(user.id),
    getRejectedWithFeedback(user.id),
    getReporterArticles(user.id),
    getPayRate(user.id),
    getPerformance(user.id),
    getSubscription(user.id),
    getSubscriptionSettings(),
  ]);

  return (
    <div className="space-y-8">
      <WelcomeBar
        kicker="Reporter desk"
        name={user.name}
        text="Your stories, reviews and earnings in one place."
        actionHref="/reporter/articles/new"
        actionLabel="Write an article"
      />

      <SubscriptionCard subscription={subscription} cheapestPerMonth={settings.yearlyMonthlyPrice} paused={!settings.enabled} />

      <EarningsPanel performance={performance} showLink />

      <section>
        <SectionTitle title="My articles at a glance" />
        <StatusCounts counts={counts} />
      </section>

      <NeedsAttention articles={rejected} />

      <section>
        <SectionTitle title="Recent articles" href="/reporter/articles" />
        {articles.length === 0 ? (
          <p className="text-muted">You have not written any articles yet.</p>
        ) : (
          <ArticleTable articles={articles.slice(0, 5)} payRate={payRate} />
        )}
      </section>
    </div>
  );
}
