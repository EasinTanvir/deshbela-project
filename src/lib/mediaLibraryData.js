import articles from "@/data/articles";
import galleryItems from "@/data/galleryItems";
import media from "@/data/media";
import users from "@/data/users";
import nextId from "@/lib/nextId";

function timesUsed(mediaId) {
  const inArticles = articles.filter((article) => article.featuredImageId === mediaId).length;
  const inGalleries = galleryItems.filter((item) => item.mediaId === mediaId).length;
  return inArticles + inGalleries;
}

export async function getMediaLibrary() {
  return media
    .map((item) => {
      const uploader = users.find((user) => user.id === item.uploadedById);
      return { ...item, uploaderName: uploader ? uploader.name : "Unknown", usedIn: timesUsed(item.id) };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function addLibraryMedia(userId, { file, altText, caption, sizeBytes }, now) {
  media.push({
    id: nextId(media, "media"),
    uploadedById: userId,
    type: "IMAGE",
    file,
    altText,
    caption,
    sizeBytes,
    createdAt: now,
  });
}

export async function deleteLibraryMedia(mediaId) {
  const index = media.findIndex((item) => item.id === mediaId);
  if (index === -1 || timesUsed(mediaId) > 0) return false;

  media.splice(index, 1);
  return true;
}
