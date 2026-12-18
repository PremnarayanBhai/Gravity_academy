import { academy } from "@/data/academy";

/** Normalises an Indian mobile number to 10 digits, or returns null if invalid.
 *  Accepts optional +91 / 91 / 0 prefixes and spaces, dashes or brackets. */
export function normaliseIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (!/^\d+$/.test(digits)) return null;
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export type EnquiryDetails = {
  name: string;
  phone: string;
  programme: string;
  board?: string;
  branch?: string;
  message?: string;
};

export function buildEnquiryMessage(d: EnquiryDetails): string {
  const lines = [
    "Hello Gravity Academy,",
    "",
    "I would like to enquire about your classes.",
    "",
    `Name: ${d.name.trim()}`,
    `Contact: ${d.phone}`,
    `Programme: ${d.programme}`,
  ];
  if (d.board) lines.push(`Board: ${d.board}`);
  if (d.branch) lines.push(`Preferred Branch: ${d.branch}`);
  if (d.message?.trim()) lines.push(`Message: ${d.message.trim()}`);
  lines.push("", "Please share the current batch and admission details.");
  return lines.join("\n");
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${academy.phone.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
