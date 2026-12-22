"use server";

import { revalidatePath, updateTag } from "next/cache";
import { SITE_CONFIG_TAG } from "@/lib/siteData";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { saveImage } from "@/lib/imageStorage";
import { readImageUpload } from "@/lib/imageUpload";
import { getSiteSettings, updateSiteSettings } from "@/lib/siteSettingsData";

const ADSENSE_PATTERN = /^ca-pub-\d{16}$/;
const ANALYTICS_PATTERN = /^G-[A-Z0-9]{6,12}$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isWebAddress(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export async function saveSiteSettings(formData) {
  const current = await getSiteSettings();
  const values = {
    name: readText(formData, "name"),
    tagline: readText(formData, "tagline"),
    copyright: readText(formData, "copyright"),
    footerNote: readText(formData, "footerNote"),
    adsensePublisherId: readText(formData, "adsensePublisherId"),
    analyticsId: readText(formData, "analyticsId").toUpperCase(),
    socialLinks: current.socialLinks.map((link) => ({ label: link.label, href: readText(formData, `social-${link.label}`) })),
  };

  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) {
    return { status: "error", errors: { form: "Only an administrator can change site settings." }, values };
  }

  const errors = {};
  if (values.name.length < 2 || values.name.length > 40) errors.name = "Please write a site name between 2 and 40 letters.";
  if (values.tagline.length > 80) errors.tagline = "Please keep the tagline under 80 letters.";
  if (values.copyright.length < 2 || values.copyright.length > 120) errors.copyright = "Please write a copyright text between 2 and 120 letters.";
  if (values.footerNote.length > 120) errors.footerNote = "Please keep the footer note under 120 letters.";
  if (values.adsensePublisherId && !ADSENSE_PATTERN.test(values.adsensePublisherId)) {
    errors.adsensePublisherId = "The publisher ID looks like ca-pub- followed by 16 numbers.";
  }
  if (values.analyticsId && !ANALYTICS_PATTERN.test(values.analyticsId)) {
    errors.analyticsId = "The measurement ID looks like G- followed by letters and numbers.";
  }
  values.socialLinks.forEach((link) => {
    if (link.href && !isWebAddress(link.href)) errors[`social-${link.label}`] = "Please write the full address, starting with https://";
  });

  const file = formData.get("logo");
  const hasNewLogo = file && typeof file !== "string" && file.size > 0;
  const upload = hasNewLogo ? await readImageUpload(file) : null;
  if (upload && upload.error) errors.logo = upload.error;

  const icon = formData.get("favicon");
  const hasNewIcon = icon && typeof icon !== "string" && icon.size > 0;
  const iconUpload = hasNewIcon ? await readImageUpload(icon) : null;
  if (iconUpload && iconUpload.error) errors.favicon = iconUpload.error;
  else if (hasNewIcon && iconUpload.type === "image/jpeg") errors.favicon = "Please use a PNG or WebP icon.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await updateSiteSettings({
    ...values,
    logoUrl: upload ? await saveImage(upload) : null,
    faviconUrl: iconUpload ? await saveImage(iconUpload) : null,
  });
  updateTag(SITE_CONFIG_TAG);
  revalidatePath("/", "layout");

  return { status: "saved", errors: {}, values };
}
