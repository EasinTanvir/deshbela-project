"use server";

import { revalidatePath } from "next/cache";
import { createApplication, getLatestApplication } from "@/lib/applicationData";
import { getCurrentUser } from "@/lib/currentUser";
import { saveImage } from "@/lib/imageStorage";
import { readImageUpload } from "@/lib/imageUpload";

const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{6,17}$/;
const WEB_PATTERN = /^https?:\/\/[^\s]+\.[^\s]+$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function applyAsReporter(formData) {
  const values = {
    phone: readText(formData, "phone"),
    topics: readText(formData, "topics"),
    bio: readText(formData, "bio"),
    cvLink: readText(formData, "cvLink"),
    sampleLink: readText(formData, "sampleLink"),
  };

  const user = await getCurrentUser();
  if (!user) return { status: "error", errors: { form: "Please log in to apply." }, values };
  if (user.roleId !== "role-reader") {
    return { status: "error", errors: { form: "Your account is already part of the DESHBELA team." }, values };
  }

  const latest = await getLatestApplication(user.id);
  if (latest && latest.status === "PENDING") {
    return { status: "error", errors: { form: "Your application is already under review." }, values };
  }

  const errors = {};
  if (!PHONE_PATTERN.test(values.phone)) errors.phone = "Please write a valid phone number.";
  if (values.topics.length < 3 || values.topics.length > 120) errors.topics = "Please write the topics you cover, between 3 and 120 letters.";
  if (values.bio.length < 50) errors.bio = "Please write at least 50 letters about yourself.";
  else if (values.bio.length > 600) errors.bio = "Please keep this under 600 letters.";
  if (!values.cvLink) errors.cvLink = "Please add a link to your CV.";
  else if (!WEB_PATTERN.test(values.cvLink)) errors.cvLink = "Please write the full web address, starting with https://";
  if (values.sampleLink && !WEB_PATTERN.test(values.sampleLink)) {
    errors.sampleLink = "Please write the full web address, starting with https://";
  }

  const photo = formData.get("photo");
  let photoUpload = null;
  if (photo && typeof photo !== "string" && photo.size > 0) {
    const upload = await readImageUpload(photo);
    if (upload.error) errors.photo = upload.error;
    else photoUpload = upload;
  }

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const photoUrl = photoUpload ? await saveImage(photoUpload) : null;
  await createApplication(user.id, { ...values, photoUrl });
  revalidatePath("/become-a-reporter");
  revalidatePath("/admin/applications");

  return { status: "success", message: "Your application has been sent.", errors: {}, values };
}
