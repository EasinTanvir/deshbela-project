"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addAdvertisement, deleteAdvertisement, getBannerPlacements, setAdvertisementStatus } from "@/lib/adData";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { saveUpload } from "@/lib/fileStorage";
import { readImageUpload } from "@/lib/imageUpload";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const SLOT_PATTERN = /^\d{6,20}$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isWebAddress(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isAdmin(user));
}

export async function createAdvertisement(formData) {
  const values = {
    title: readText(formData, "title"),
    type: readText(formData, "type") === "ADSENSE" ? "ADSENSE" : "IMAGE",
    placement: readText(formData, "placement"),
    targetUrl: readText(formData, "targetUrl"),
    adsenseSlotId: readText(formData, "adsenseSlotId"),
    startDate: readText(formData, "startDate"),
    endDate: readText(formData, "endDate"),
  };

  if (!(await isAllowed())) {
    return { status: "error", errors: { form: "Only an administrator can add ads." }, values };
  }

  const errors = {};
  const placements = await getBannerPlacements();

  if (values.title.length < 3 || values.title.length > 80) errors.title = "Please write a name between 3 and 80 letters.";
  if (!placements.some((placement) => placement.id === values.placement)) errors.placement = "Please choose a place.";

  if (!DATE_PATTERN.test(values.startDate)) errors.startDate = "Please choose the first day.";
  if (!DATE_PATTERN.test(values.endDate)) errors.endDate = "Please choose the last day.";
  else if (values.endDate < values.startDate) errors.endDate = "The last day must be after the first day.";

  let upload = null;
  if (values.type === "IMAGE") {
    if (!isWebAddress(values.targetUrl)) errors.targetUrl = "Please write the full web address, starting with https://";
    upload = await readImageUpload(formData.get("image"));
    if (upload.error) errors.image = upload.error;
  } else if (!SLOT_PATTERN.test(values.adsenseSlotId)) {
    errors.adsenseSlotId = "Please write the ad slot number from Google AdSense.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await addAdvertisement({
    title: values.title,
    type: values.type,
    placement: values.placement,
    imageUrl: upload ? await saveUpload(upload, "ads") : null,
    targetUrl: values.type === "IMAGE" ? values.targetUrl : null,
    adsenseSlotId: values.type === "ADSENSE" ? values.adsenseSlotId : null,
    startDate: values.startDate,
    endDate: values.endDate,
  });

  revalidatePath("/admin/ads");
  return { status: "success", message: "Added.", redirectTo: "/admin/ads" };
}

export async function toggleAdvertisement(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const status = readText(formData, "status") === "PAUSED" ? "PAUSED" : "ACTIVE";
  await setAdvertisementStatus(readText(formData, "adId"), status);
  revalidatePath("/admin/ads");
  return { status: "success", message: status === "PAUSED" ? "Ad paused." : "Ad is running again.", redirectTo: "/admin/ads" };
}

export async function removeAdvertisement(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteAdvertisement(readText(formData, "adId"));
  revalidatePath("/admin/ads");
  return { status: "success", message: "Deleted.", redirectTo: "/admin/ads" };
}
