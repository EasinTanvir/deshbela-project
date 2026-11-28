import advertiserInquiries from "@/data/advertiserInquiries";
import contactMessages from "@/data/contactMessages";
import nextId from "@/lib/nextId";

function newestFirst(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

export async function getContactMessages() {
  return [...contactMessages].sort(newestFirst);
}

export async function getAdvertiserInquiries() {
  return [...advertiserInquiries].sort(newestFirst);
}

export async function saveContactMessage({ name, email, subject, message }, now) {
  contactMessages.push({ id: nextId(contactMessages, "msg"), name, email, subject, message, createdAt: now });
}

export async function saveAdvertiserInquiry({ name, email, phone, message }, now) {
  advertiserInquiries.push({
    id: nextId(advertiserInquiries, "inq"),
    name,
    email,
    phone,
    message,
    status: "NEW",
    createdAt: now,
  });
}

export async function markInquiryReplied(inquiryId) {
  const inquiry = advertiserInquiries.find((item) => item.id === inquiryId);
  if (inquiry) inquiry.status = "REPLIED";
}

export async function deleteContactMessage(messageId) {
  const index = contactMessages.findIndex((item) => item.id === messageId);
  if (index !== -1) contactMessages.splice(index, 1);
}
