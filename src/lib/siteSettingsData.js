import siteConfig from "@/data/siteConfig";

export async function getSeoSettings() {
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
  siteConfig.description = description;
  Object.assign(siteConfig.seo, { siteTitle, googleNewsName, googleNewsLanguage, inGoogleNews });
  if (shareImage) siteConfig.seo.shareImage = shareImage;
}

export async function getSiteSettings() {
  return {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    logoUrl: siteConfig.logoUrl,
    adsensePublisherId: siteConfig.adsensePublisherId,
    analyticsId: siteConfig.analyticsId,
    socialLinks: siteConfig.socialLinks.map((link) => ({ label: link.label, href: link.href === "#" ? "" : link.href })),
  };
}

export async function updateSiteSettings({ name, tagline, logoUrl, adsensePublisherId, analyticsId, socialLinks }) {
  Object.assign(siteConfig, { name, tagline, adsensePublisherId, analyticsId });
  if (logoUrl) siteConfig.logoUrl = logoUrl;

  siteConfig.socialLinks.forEach((link) => {
    const changed = socialLinks.find((item) => item.label === link.label);
    if (changed) link.href = changed.href || "#";
  });
}
