import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import ArticleCountBoxes from "@/components/pages/admin/ArticleCountBoxes";
import PeopleCountBoxes from "@/components/pages/admin/PeopleCountBoxes";
import LatestComments from "@/components/pages/admin/LatestComments";
import LatestMessages from "@/components/pages/admin/LatestMessages";
import { getDashboard } from "@/lib/adminDashboardData";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";

export default async function DashboardOverview() {
  const user = await requireEditor();
  const dashboard = await getDashboard(isAdmin(user));

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg text-ink">
          Welcome back, <span className="font-semibold">{user.name.split(" ")[0]}</span>.
        </p>
        <Link
          href="/admin/articles/new"
          className="self-start bg-brand px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark"
        >
          New article
        </Link>
      </div>

      <section>
        <SectionTitle title="Articles" href="/admin/articles" />
        <ArticleCountBoxes counts={dashboard.counts} />
      </section>

      <section>
        <SectionTitle title="People" />
        <PeopleCountBoxes people={dashboard.people} />
      </section>

      <section>
        <SectionTitle title="Waiting for review" href="/admin/reviews" />
        {dashboard.queue.length === 0 ? (
          <p className="text-sm text-muted">Nothing is waiting for review.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {dashboard.queue.map((article) => (
              <li key={article.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/reviews/${article.id}`}
                    className="font-serif text-base font-semibold leading-snug text-ink hover:underline"
                  >
                    {article.title}
                  </Link>
                  <p className="text-xs text-muted">
                    By {article.authorNames.join(", ")} · sent on{" "}
                    <time dateTime={article.updatedAt}>{formatDay(article.updatedAt)}</time>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <section className={`min-w-0 ${dashboard.messages ? "lg:border-r lg:border-line lg:pr-8" : "lg:col-span-2"}`}>
          <SectionTitle title="Latest comments" />
          <LatestComments comments={dashboard.comments} />
        </section>

        {dashboard.messages && (
          <section className="min-w-0 lg:pl-8">
            <SectionTitle title="Latest messages" href="/admin/messages" />
            <LatestMessages messages={dashboard.messages} />
          </section>
        )}
      </div>
    </div>
  );
}
