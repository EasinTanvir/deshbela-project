import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { advertiserInquiries, contactMessages } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function getContactMessages() {
  return db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
}

export async function getAdvertiserInquiries() {
  return db.select().from(advertiserInquiries).orderBy(desc(advertiserInquiries.createdAt));
}

export async function saveContactMessage({ name, email, subject, message }, now) {
  await db
    .insert(contactMessages)
    .values({ id: await nextId(contactMessages, "msg"), name, email, subject, message, createdAt: now });
}

export async function saveAdvertiserInquiry({ name, email, phone, message }, now) {
  await db.insert(advertiserInquiries).values({
    id: await nextId(advertiserInquiries, "inq"),
    name,
    email,
    phone,
    message,
    status: "NEW",
    createdAt: now,
  });
}

export async function markInquiryReplied(inquiryId) {
  await db.update(advertiserInquiries).set({ status: "REPLIED" }).where(eq(advertiserInquiries.id, inquiryId));
}

export async function deleteContactMessage(messageId) {
  await db.delete(contactMessages).where(eq(contactMessages.id, messageId));
}
