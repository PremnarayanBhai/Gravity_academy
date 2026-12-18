import { test, expect } from "@playwright/test";
import { normaliseIndianMobile, buildEnquiryMessage, whatsappUrl } from "@/lib/enquiry";

test.describe("enquiry helpers", () => {
  test("accepts valid Indian mobile formats", () => {
    for (const ok of ["9898333728", "+91 98983 33728", "919898333728", "09898333728", "98983-33728", "6000000000"]) {
      expect(normaliseIndianMobile(ok), ok).toHaveLength(10);
    }
  });

  test("rejects invalid numbers", () => {
    for (const bad of ["", "12345", "5898333728", "98983337281", "abcdefghij", "+1 9898333728"]) {
      expect(normaliseIndianMobile(bad), bad).toBeNull();
    }
  });

  test("builds the WhatsApp message and URL", () => {
    const msg = buildEnquiryMessage({ name: " Asha ", phone: "9898333728", programme: "JEE Preparation", board: "CBSE", message: "" });
    expect(msg.startsWith("Hello Gravity Academy,")).toBe(true);
    expect(msg).toContain("Name: Asha\n");
    expect(msg).toContain("Board: CBSE");
    expect(msg).not.toContain("Preferred Branch");
    expect(msg).not.toContain("Message:");
    expect(whatsappUrl("A & B\nC")).toBe("https://wa.me/919898333728?text=A%20%26%20B%0AC");
  });
});
