import { test, expect, type Page } from "@playwright/test";

const pages = [
  { path: "/", h1: /Where Curiosity\s*Meets Confidence/ },
  { path: "/courses", h1: /Every Stage\.\s*Every Ambition\./ },
  { path: "/about", h1: /More Than a Classroom\./ },
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768;

for (const p of pages) {
  test(`${p.path} renders without errors or horizontal overflow`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(p.path);
    await expect(page.locator("h1")).toHaveText(p.h1);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForTimeout(1500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("call links use the academy number", async ({ page }) => {
  await page.goto("/");
  const tel = page.locator('a[href="tel:+919898333728"]');
  expect(await tel.count()).toBeGreaterThan(0);
});

test("route transition navigates and back/forward still work", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Courses" }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Courses" }).click();
  }
  // generous timeout: software-rendered WebGL (SwiftShader) in CI can stall the main thread
  await expect(page).toHaveURL(/\/courses$/, { timeout: 15_000 });
  await expect(page.locator("h1")).toContainText("Every Stage");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toContainText("Where Curiosity");
  await page.goForward();
  await expect(page).toHaveURL(/\/courses$/);
});

test("home programme card opens courses with that category selected", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: /View Entrance Exams programmes/ }).click();
  await expect(page).toHaveURL(/\/courses\?category=entrance/);
  await expect(page.getByRole("button", { name: "JEE & NEET", pressed: true })).toBeVisible();
  await expect(page.locator("#programmes h3")).toHaveText(["JEE Preparation", "NEET Preparation"]);
});

test("course filter updates the list and the URL", async ({ page }) => {
  // Reduced motion pauses the software-rendered 3D scene, which otherwise starves CPU under parallel runs.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/courses");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("#programmes h3")).toHaveCount(8);
  await page.getByRole("button", { name: "B.Com & BBA" }).click();
  await expect(page.locator("#programmes h3")).toHaveText(["B.Com Coaching", "BBA Coaching"]);
  await expect(page).toHaveURL(/category=college/);
  await page.getByRole("button", { name: "All Programmes" }).click();
  await expect(page.locator("#programmes h3")).toHaveCount(8);
  // A link back to the category just left must select it again (URL is the source of truth).
  await page.locator('footer a[href="/courses?category=college"]').click();
  await expect(page.locator("#programmes h3")).toHaveText(["B.Com Coaching", "BBA Coaching"]);
});

test("transition to a section link lands on that section", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator('main a[href="/about#locations"]').first().click();
  await expect(page).toHaveURL(/\/about#locations$/, { timeout: 15_000 });
  await expect(page.locator("#locations")).toBeInViewport();
});

test("enquiry modal preselects course, validates and builds the WhatsApp URL", async ({ page }) => {
  await page.goto("/courses?category=entrance");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = (url?: string | URL) => {
      (window as unknown as { __opened: string[] }).__opened.push(String(url));
      return null;
    };
  });
  await page.getByRole("button", { name: /Enquire About This Course.*JEE Preparation/ }).click();
  const dialog = page.getByRole("dialog", { name: "Let's Find the Right Course" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel(/Class or Programme/)).toHaveValue("JEE Preparation (Engineering Entrance)");

  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(dialog.getByText("Please enter the parent or guardian's name.")).toBeVisible();
  await expect(dialog.getByLabel(/Parent or Guardian Name/)).toBeFocused();

  await dialog.getByLabel(/Parent or Guardian Name/).fill("Asha Patel");
  await dialog.getByLabel(/Contact Number/).fill("12345");
  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(dialog.getByText(/valid 10-digit Indian mobile number/)).toBeVisible();

  await dialog.getByLabel(/Contact Number/).fill("+91 98765 43210");
  await dialog.getByLabel(/Preferred Board/).selectOption("CBSE");
  await dialog.getByLabel(/Message/).fill("Class 11 & JEE");
  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).click();
  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  expect(opened).toHaveLength(1);
  const url = new URL(opened[0]);
  expect(url.origin + url.pathname).toBe("https://wa.me/919898333728");
  const text = url.searchParams.get("text")!;
  expect(text).toContain("Name: Asha Patel");
  expect(text).toContain("Contact: 9876543210");
  expect(text).toContain("Programme: JEE Preparation (Engineering Entrance)");
  expect(text).toContain("Board: CBSE");
  expect(text).toContain("Message: Class 11 & JEE");
  expect(text).not.toContain("Preferred Branch");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("gallery lightbox supports keyboard navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Classroom learning.*view larger/ }).click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("figcaption")).toContainText("Students in session");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(viewer.locator("figcaption")).toContainText("Academy entrance");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

test("skip link is the first keyboard stop", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("FAQ accordion expands and collapses", async ({ page }) => {
  await page.goto("/courses");
  const q = page.getByRole("button", { name: "Does the academy offer JEE and NEET coaching?" });
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("JEE and NEET preparation are part of")).toBeVisible();
});

test("reduced motion: navigation is instant and the scene does not animate", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("button", { name: /Pause animation/ })).toHaveCount(0);
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About Us" }).click();
  await expect(page).toHaveURL(/\/about$/, { timeout: 15_000 });
  await expect(page.locator("svg.fixed.inset-0")).toHaveCount(0);
  await ctx.close();
});

test("WebGL unavailable: static poster stays and no canvas is created", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(() => {
    const proto = HTMLCanvasElement.prototype as unknown as { getContext: (this: HTMLCanvasElement, type: string, ...rest: unknown[]) => unknown };
    const orig = proto.getContext;
    proto.getContext = function (type, ...rest) {
      return String(type).startsWith("webgl") ? null : orig.call(this, type, ...rest);
    };
  });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.waitForTimeout(2500);
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator('img[src*="hero-poster"]')).toBeVisible();
  await ctx.close();
});

test("pause control stops the hero animation", async ({ page }) => {
  test.skip(isMobile(page), "desktop check");
  await page.goto("/");
  const btn = page.getByRole("button", { name: "Pause animation" });
  await expect(btn).toBeVisible({ timeout: 20_000 });
  await btn.click();
  await expect(page.getByRole("button", { name: "Play animation" })).toHaveAttribute("aria-pressed", "true");
});
