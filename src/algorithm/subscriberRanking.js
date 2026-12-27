import { desc, sql } from "drizzle-orm";
import { articles } from "@/db/schema";
import { RANKING_DAYS } from "@/lib/subscription/plans";

const writtenBySubscriber = sql`exists (
  select 1 from article_authors
  join reporter_subscriptions on reporter_subscriptions.user_id = article_authors.user_id
  where article_authors.article_id = ${articles.id}
    and reporter_subscriptions.ends_at > now()
)`;

const isRecent = sql`${articles.publishedAt} > now() - make_interval(days => ${RANKING_DAYS})`;

export const subscriberBoost = sql`(${writtenBySubscriber} and ${isRecent})`;

export const subscriberFirst = [desc(subscriberBoost), desc(articles.publishedAt)];
