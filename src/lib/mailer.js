import nodemailer from "nodemailer";

export function isMailReady() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
}

function createTransport() {
  const port = Number(process.env.SMTP_PORT) || 587;
  const hasLogin = process.env.SMTP_USER && process.env.SMTP_PASSWORD;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: hasLogin ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
  });
}

export async function sendMail({ to, subject, text, replyTo }) {
  if (!isMailReady()) return false;

  try {
    await createTransport().sendMail({ from: process.env.SMTP_FROM, to, subject, text, replyTo });
    return true;
  } catch {
    return false;
  }
}
