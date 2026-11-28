import articles from "@/data/articles";
import { getPublished, newestFirst, withCategory } from "@/lib/articleHelpers";

function breakingInOrder() {
  return articles
    .filter((article) => article.isBreaking)
    .sort((a, b) => a.breakingPriority - b.breakingPriority);
}

function renumber(list) {
  list.forEach((article, index) => {
    article.breakingPriority = index + 1;
  });
}

export async function getBreakingNews() {
  return breakingInOrder().map(withCategory);
}

export async function getBreakingCandidates() {
  return getPublished()
    .filter((article) => !article.isBreaking)
    .sort(newestFirst)
    .slice(0, 20)
    .map((article) => ({ id: article.id, title: article.title }));
}

export async function moveBreakingNews(articleId, direction) {
  const list = breakingInOrder();
  const index = list.findIndex((article) => article.id === articleId);
  const target = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || target < 0 || target >= list.length) return;

  [list[index], list[target]] = [list[target], list[index]];
  renumber(list);
}

export async function addBreakingNews(articleId) {
  const article = getPublished().find((item) => item.id === articleId);
  if (!article || article.isBreaking) return;

  const list = breakingInOrder();
  article.isBreaking = true;
  renumber([...list, article]);
}

export async function removeBreakingNews(articleId) {
  const article = articles.find((item) => item.id === articleId);
  if (!article || !article.isBreaking) return;

  article.isBreaking = false;
  article.breakingPriority = 0;
  renumber(breakingInOrder());
}
