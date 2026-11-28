import articles from "@/data/articles";
import comments from "@/data/comments";
import users from "@/data/users";
import { getArticleCounts } from "@/lib/adminArticleData";
import { getAdvertiserInquiries, getContactMessages } from "@/lib/messageData";
import { getReviewQueue } from "@/lib/reviewData";

function latestComments() {
  return [...comments]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
    .map((comment) => {
      const reader = users.find((user) => user.id === comment.userId);
      const article = articles.find((item) => item.id === comment.articleId);
      return {
        ...comment,
        readerName: reader ? reader.name : "Reader",
        articleTitle: article ? article.title : "Deleted article",
        articleSlug: article && article.status === "PUBLISHED" ? article.slug : null,
      };
    });
}

async function latestMessages() {
  const [inquiries, messages] = await Promise.all([getAdvertiserInquiries(), getContactMessages()]);

  const combined = [
    ...inquiries.map((item) => ({ id: item.id, kind: "Advertiser", from: item.name, title: item.message, isNew: item.status === "NEW", createdAt: item.createdAt })),
    ...messages.map((item) => ({ id: item.id, kind: "Contact", from: item.name, title: item.subject, isNew: false, createdAt: item.createdAt })),
  ];

  return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
}

export async function getDashboard(includeMessages) {
  const [counts, queue] = await Promise.all([getArticleCounts(), getReviewQueue()]);

  return {
    counts,
    queue: queue.slice(0, 5),
    comments: latestComments(),
    messages: includeMessages ? await latestMessages() : null,
  };
}
