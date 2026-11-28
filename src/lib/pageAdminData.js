import pages from "@/data/pages";

export async function getPagesForAdmin() {
  return pages.map((page) => ({ id: page.id, title: page.title, slug: page.slug, updatedAt: page.updatedAt }));
}

export async function getPageForEdit(pageId) {
  return pages.find((page) => page.id === pageId) || null;
}

export async function updatePage(pageId, { title, body, metaTitle, metaDescription }, now) {
  const page = pages.find((item) => item.id === pageId);
  if (!page) return false;

  Object.assign(page, { title, body, metaTitle, metaDescription, updatedAt: now });
  return true;
}
