import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import DashboardCard from "@/components/dashboard/DashboardCard";
import WelcomeBar from "@/components/dashboard/WelcomeBar";
import ArticleCountBoxes from "@/components/pages/admin/ArticleCountBoxes";
import PeopleCountBoxes from "@/components/pages/admin/PeopleCountBoxes";
import LatestComments from "@/components/pages/admin/LatestComments";
import LatestMessages from "@/components/pages/admin/LatestMessages";
import PostRankList from "@/components/pages/admin/PostRankList";
import { getDashboard } from "@/lib/adminDashboardData";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";

export default async function DashboardOverview() {
  const user = await requireEditor();
  const admin = isAdmin(user);
  const dashboard = await getDashboard(admin);

  return (
    <div className="space-y-8">
      <WelcomeBar
        kicker="Newsroom"
        name={user.name}
        text="Here is how the paper is doing today."
        actionHref="/admin/articles/new"
        actionLabel="New article"
      />

      <section>
        <SectionTitle title="Articles" href="/admin/articles" />
        <ArticleCountBoxes counts={dashboard.counts} />
      </section>

      {admin && (
        <section>
          <SectionTitle title="People" />
          <PeopleCountBoxes people={dashboard.people} />
        </section>
      )}

      <div className={`grid gap-6 ${admin ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
        <DashboardCard title="Top 5 by views">
          <PostRankList posts={dashboard.topByViews} valueOf={(post) => `${post.views.toLocaleString("en-US")} views`} />
        </DashboardCard>
        {admin && (
          <DashboardCard title="Top 5 by earnings">
            <PostRankList posts={dashboard.topByEarnings} valueOf={(post) => formatTaka(post.earned)} />
          </DashboardCard>
        )}
        <DashboardCard title="Top 5 by engagement">
          <PostRankList
            posts={dashboard.topByEngagement}
            valueOf={(post) => `${post.engagement} in total`}
            detailOf={(post) => `${post.reactions} reactions, ${post.comments} comments, ${post.bookmarks} saves`}
          />
        </DashboardCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCard title="Most recent 5 posts" href="/admin/articles">
          <PostRankList posts={dashboard.recentPosts} valueOf={(post) => formatDay(post.publishedAt)} ranked={false} />
        </DashboardCard>

        <DashboardCard title="Waiting for review" href="/admin/reviews">
          {dashboard.queue.length === 0 ? (
            <p className="text-sm text-muted">Nothing is waiting for review.</p>
          ) : (
            <ul className="divide-y divide-line">
              {dashboard.queue.map((article) => (
                <li key={article.id} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/admin/reviews/${article.id}`}
                    className="line-clamp-2 text-sm font-medium leading-snug text-ink hover:text-primary"
                  >
                    {article.title}
                  </Link>
                  <p className="mt-1 text-xs text-muted">
                    By {article.authorNames.join(", ")} · sent on{" "}
                    <time dateTime={article.updatedAt}>{formatDay(article.updatedAt)}</time>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </DashboardCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardCard title="Latest comments" className={dashboard.messages ? "" : "lg:col-span-2"}>
          <LatestComments comments={dashboard.comments} />
        </DashboardCard>

        {dashboard.messages && (
          <DashboardCard title="Latest messages" href="/admin/messages">
            <LatestMessages messages={dashboard.messages} />
          </DashboardCard>
        )}
      </div>
    </div>
  );
}
