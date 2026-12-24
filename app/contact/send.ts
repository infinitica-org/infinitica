"use server";

import { Resend } from "resend";
import { enquiryEmail } from "./email";
import { enquiryAddress, interests } from "./interests";

const attempts = new Map<string, number[]>();

function limited(email: string) {
  const now = Date.now();
  let total = 0;
  for (const [key, timestamps] of attempts) {
    const recent = timestamps.filter(t => now - t < 600_000);
    if (recent.length) attempts.set(key, recent);
    else attempts.delete(key);
    total += recent.length;
  }
  const recent = attempts.get(email) ?? [];
  if (total >= 50 || recent.length >= 3) return true;
  attempts.set(email, [...recent, now]);
  return false;
}

export async function sendEnquiry(data: FormData) {
  if (data.get("website")) return "invalid";
  const read = (field: string) => String(data.get(field) ?? "").trim();
  const name = read("name"), email = read("email"), topic = read("topic");
  const company = read("company"), role = read("role"), message = read("message");
  if (!name || !message || name.length > 120 || message.length > 2000 ||
      company.length > 150 || role.length > 120 || email.length > 254 ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
      !interests.includes(topic)) return "invalid";

  const { RESEND_API_KEY, PARTNER_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !PARTNER_FROM_EMAIL) return "unavailable";
  if (limited(email.toLowerCase())) return "limited";
  try {
    const result = await new Resend(RESEND_API_KEY).emails.send({
      from: PARTNER_FROM_EMAIL,
      to: enquiryAddress,
      replyTo: email,
      ...enquiryEmail({name, email, topic, company, role, message}),
    });
    return result.data?.id ? "sent" : "unavailable";
  } catch {
    return "unavailable";
  }
}
