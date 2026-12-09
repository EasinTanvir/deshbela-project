import { queryPublished } from "@/lib/articleHelpers";

export async function getLatestForNotFound(limit = 4) {
  return queryPublished({ limit });
}
