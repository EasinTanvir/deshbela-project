import articles from "@/data/articles";
import articleTags from "@/data/articleTags";
import categories from "@/data/categories";
import tags from "@/data/tags";
import nextId from "@/lib/nextId";

function articleCountFor(categoryId) {
  return articles.filter((article) => article.categoryId === categoryId).length;
}

function tagUseCount(tagId) {
  return articleTags.filter((link) => link.tagId === tagId).length;
}

export async function getCategoryTree() {
  return categories
    .filter((category) => !category.parentId)
    .map((parent) => ({
      ...parent,
      articleCount: articleCountFor(parent.id),
      children: categories
        .filter((category) => category.parentId === parent.id)
        .map((child) => ({ ...child, articleCount: articleCountFor(child.id) })),
    }));
}

export async function getCategory(categoryId) {
  return categories.find((category) => category.id === categoryId) || null;
}

export async function isCategorySlugTaken(slug, exceptId) {
  return categories.some((category) => category.slug === slug && category.id !== exceptId);
}

export async function hasSubCategories(categoryId) {
  return categories.some((category) => category.parentId === categoryId);
}

export async function isTopCategory(categoryId) {
  return categories.some((category) => category.id === categoryId && !category.parentId);
}

export async function saveCategory({ id, name, slug, parentId }) {
  const existing = categories.find((category) => category.id === id);
  if (existing) {
    Object.assign(existing, { name, slug, parentId: parentId || null });
    return;
  }

  categories.push({ id: nextId(categories, "cat"), parentId: parentId || null, name, slug });
}

export async function deleteCategory(categoryId) {
  const index = categories.findIndex((category) => category.id === categoryId);
  const isInUse = articleCountFor(categoryId) > 0 || (await hasSubCategories(categoryId));
  if (index === -1 || isInUse) return false;

  categories.splice(index, 1);
  return true;
}

export async function getTagsWithUse() {
  return [...tags]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((tag) => ({ ...tag, articleCount: tagUseCount(tag.id) }));
}

export async function getTag(tagId) {
  return tags.find((tag) => tag.id === tagId) || null;
}

export async function isTagSlugTaken(slug, exceptId) {
  return tags.some((tag) => tag.slug === slug && tag.id !== exceptId);
}

export async function saveTag({ id, name, slug }) {
  const existing = tags.find((tag) => tag.id === id);
  if (existing) {
    Object.assign(existing, { name, slug });
    return;
  }

  tags.push({ id: nextId(tags, "tag"), name, slug });
}

export async function deleteTag(tagId) {
  const index = tags.findIndex((tag) => tag.id === tagId);
  if (index === -1) return;

  tags.splice(index, 1);
  for (let i = articleTags.length - 1; i >= 0; i -= 1) {
    if (articleTags[i].tagId === tagId) articleTags.splice(i, 1);
  }
}
