"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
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

export async function saveSiteSettings(previousState, formData) {
  const round = previousState.round + 1;
  const current = await getSiteSettings();
  const values = {
    name: readText(formData, "name"),
    tagline: readText(formData, "tagline"),
    adsensePublisherId: readText(formData, "adsensePublisherId"),
    analyticsId: readText(formData, "analyticsId").toUpperCase(),
    socialLinks: current.socialLinks.map((link) => ({ label: link.label, href: readText(formData, `social-${link.label}`) })),
  };

  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) {
    return { status: "error", round, errors: { form: "Only an administrator can change site settings." }, values };
  }

  const errors = {};
  if (values.name.length < 2 || values.name.length > 40) errors.name = "Please write a site name between 2 and 40 letters.";
  if (values.tagline.length > 80) errors.tagline = "Please keep the tagline under 80 letters.";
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

  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  await updateSiteSettings({ ...values, logoUrl: upload ? upload.dataUrl : null });
  revalidatePath("/", "layout");

  return { status: "saved", round, errors: {}, values };
}
