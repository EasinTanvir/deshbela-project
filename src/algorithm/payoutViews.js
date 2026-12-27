import { earningFor } from "@/lib/earnings";

export function viewsOf(viewCount, mark) {
  const startViews = mark ? mark.startViews : 0;
  const paidViews = mark ? Math.max(mark.paidViews, startViews) : 0;

  return {
    startViews,
    paidViews,
    countedViews: Math.max(0, viewCount - startViews),
    unpaidViews: Math.max(0, viewCount - paidViews),
  };
}

export function planPayout(stories, marks, payRate) {
  const items = stories
    .map((story) => {
      const { paidViews, unpaidViews } = viewsOf(story.viewCount, marks.get(story.articleId));
      return {
        articleId: story.articleId,
        fromViews: paidViews,
        toViews: paidViews + unpaidViews,
        views: unpaidViews,
        amount: earningFor(unpaidViews, payRate.payAmount, payRate.payViews),
      };
    })
    .filter((item) => item.views > 0);

  const views = items.reduce((sum, item) => sum + item.views, 0);
  return { items, views, amount: earningFor(views, payRate.payAmount, payRate.payViews) };
}

export function startMarks(stories) {
  return stories.map((story) => ({ articleId: story.articleId, startViews: story.viewCount, paidViews: story.viewCount }));
}
