import articleAuthors from "@/data/articleAuthors";
import articles from "@/data/articles";
import reporterProfiles from "@/data/reporterProfiles";
import users from "@/data/users";
import nextId from "@/lib/nextId";

function publishedCount(userId) {
  const ids = articleAuthors.filter((link) => link.userId === userId).map((link) => link.articleId);
  return articles.filter((article) => ids.includes(article.id) && article.status === "PUBLISHED").length;
}

export async function getReporterProfiles() {
  return reporterProfiles
    .map((profile) => {
      const user = users.find((item) => item.id === profile.userId);
      return {
        ...profile,
        name: user ? user.name : "Unknown",
        email: user ? user.email : "",
        isStillReporter: Boolean(user && user.roleId === "role-reporter"),
        publishedCount: publishedCount(profile.userId),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getReportersWithoutProfile() {
  return users
    .filter((user) => user.roleId === "role-reporter")
    .filter((user) => !reporterProfiles.some((profile) => profile.userId === user.id))
    .map((user) => ({ id: user.id, name: user.name }));
}

export async function getProfileForAdmin(profileId) {
  const profile = reporterProfiles.find((item) => item.id === profileId);
  if (!profile) return null;

  const user = users.find((item) => item.id === profile.userId);
  return { ...profile, name: user ? user.name : "Unknown" };
}

export async function saveReporterProfile({ id, userId, designation, bio, payAmount, payViews }) {
  const existing = reporterProfiles.find((profile) => profile.id === id);
  if (existing) {
    Object.assign(existing, { designation, bio, payAmount, payViews });
    return;
  }

  reporterProfiles.push({ id: nextId(reporterProfiles, "rep"), userId, designation, bio, photoUrl: null, payAmount, payViews });
}
