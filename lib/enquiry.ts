/** Shared validation for the enquiry form — used by the browser and the server. */

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const LIMITS = { name: 100, email: 200, phone: 25, message: 3000, messageMin: 10 };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-().]{7,25}$/;

export function normalise(raw: Partial<Record<keyof EnquiryInput, unknown>>): EnquiryInput {
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return { name: s(raw.name), email: s(raw.email), phone: s(raw.phone), message: s(raw.message) };
}

export function validate(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  else if (v.name.length > LIMITS.name) e.name = "Please shorten your name.";

  if (!v.email) e.email = "Please enter your email address.";
  else if (v.email.length > LIMITS.email || !EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";

  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone) e.phone = "Please enter a phone number.";
  else if (!PHONE_RE.test(v.phone) || digits.length < 7 || digits.length > 15)
    e.phone = "Please enter a valid phone number, including the country code if outside India.";

  if (v.message.length < LIMITS.messageMin) e.message = "Please tell us a little about the project or enquiry.";
  else if (v.message.length > LIMITS.message) e.message = `Please keep this under ${LIMITS.message} characters.`;

  return e;
}
