import { deleteImage } from "@/lib/imageStorage";
import { readSiteConfig, writeSiteConfig } from "@/lib/siteConfigStore";

export async function getSeoSettings() {
  const siteConfig = await readSiteConfig();
  return {
    siteTitle: siteConfig.seo.siteTitle,
    description: siteConfig.description,
    shareImage: siteConfig.seo.shareImage,
    googleNewsName: siteConfig.seo.googleNewsName,
    googleNewsLanguage: siteConfig.seo.googleNewsLanguage,
    inGoogleNews: siteConfig.seo.inGoogleNews,
  };
}

export async function updateSeoSettings({ siteTitle, description, shareImage, googleNewsName, googleNewsLanguage, inGoogleNews }) {
  const siteConfig = await readSiteConfig();
  siteConfig.description = description;
  Object.assign(siteConfig.seo, { siteTitle, googleNewsName, googleNewsLanguage, inGoogleNews });
  if (shareImage) {
    await deleteImage(siteConfig.seo.shareImage);
    siteConfig.seo.shareImage = shareImage;
  }
  await writeSiteConfig(siteConfig);
}

export async function getSiteSettings() {
  const siteConfig = await readSiteConfig();
  return {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    logoUrl: siteConfig.logoUrl,
    faviconUrl: siteConfig.faviconUrl,
    copyright: siteConfig.copyright,
    footerNote: siteConfig.footerNote,
    adsensePublisherId: siteConfig.adsensePublisherId,
    analyticsId: siteConfig.analyticsId,
    socialLinks: siteConfig.socialLinks.map((link) => ({ label: link.label, href: link.href === "#" ? "" : link.href })),
  };
}

export async function updateSiteSettings({ name, tagline, copyright, footerNote, logoUrl, faviconUrl, adsensePublisherId, analyticsId, socialLinks }) {
  const siteConfig = await readSiteConfig();
  Object.assign(siteConfig, { name, tagline, copyright, footerNote, adsensePublisherId, analyticsId });
  if (faviconUrl) {
    await deleteImage(siteConfig.faviconUrl);
    siteConfig.faviconUrl = faviconUrl;
  }
  if (logoUrl) {
    await deleteImage(siteConfig.logoUrl);
    siteConfig.logoUrl = logoUrl;
  }

  siteConfig.socialLinks.forEach((link) => {
    const changed = socialLinks.find((item) => item.label === link.label);
    if (changed) link.href = changed.href || "#";
  });
  await writeSiteConfig(siteConfig);
}
