import { test, expect } from "@playwright/test";

test.describe("Zereshk Persian site", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("RTL + Arabic title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page).toHaveTitle(/زرشك/);
  });

  test("preloader hides", async ({ page }) => {
    await page.waitForTimeout(1600);
    await expect(page.locator("#preloader")).toBeHidden();
  });

  test("hero renders headline + CTAs", async ({ page }) => {
    await expect(page.locator(".hero h1")).toBeVisible();
    await expect(page.locator('.hero-cta a[href="#reserve"]')).toBeVisible();
  });

  test("real rating cited (4.5 google maps)", async ({ page }) => {
    await expect(page.locator(".trust")).toContainText("4.5");
    await expect(page.locator(".trust")).toContainText("خرائط قوقل");
  });

  test("no invented prices — uses حسب القائمة", async ({ page }) => {
    const prices = page.locator(".dish-price");
    const count = await prices.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(prices.nth(i)).toHaveText("حسب القائمة");
    }
  });

  test("gender-neutral copy (no احجزي / لكِ)", async ({ page }) => {
    const body = await page.locator("body").innerText();
    expect(body).not.toMatch(/احجزي|اطلبي|لكِ/);
    expect(body).toContain("احجز");
  });

  test("all images reference existing files", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      const src = await imgs.nth(i).getAttribute("src");
      expect(src).toBeTruthy();
      const res = await page.request.get(src!.startsWith("http") ? src! : "/" + src);
      expect(res.status(), `image ${src} should load`).toBe(200);
    }
  });

  test("images have alt + dimensions", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      await expect(imgs.nth(i)).toHaveAttribute("alt", /.+/);
      await expect(imgs.nth(i)).toHaveAttribute("width", /.+/);
      await expect(imgs.nth(i)).toHaveAttribute("height", /.+/);
    }
  });

  test("mobile menu opens full-screen with visible close", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toHaveClass(/open/);
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await expect(page.locator("#mmClose")).toBeVisible();
    await page.locator("#mmClose").click();
    await expect(menu).not.toHaveClass(/open/);
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    );
    expect(overflow).toBeFalsy();
  });

  test("reservation validates required fields", async ({ page }) => {
    await page.locator('.res-form button[type="submit"]').click();
    await expect(page.locator("#r-name").locator("..")).toHaveClass(/invalid/);
  });

  test("lightbox opens and closes", async ({ page }) => {
    await page.locator(".g-item").first().click();
    await expect(page.locator("#lightbox")).toHaveClass(/open/);
    await page.locator("#lbClose").click();
    await expect(page.locator("#lightbox")).not.toHaveClass(/open/);
  });

  test("JSON-LD Restaurant with aggregateRating", async ({ page }) => {
    const json = await page.locator('script[type="application/ld+json"]').innerText();
    const data = JSON.parse(json);
    expect(data["@type"]).toBe("Restaurant");
    expect(data.aggregateRating.ratingValue).toBe("4.5");
    expect(data.aggregateRating.reviewCount).toBe("1780");
    expect(data.servesCuisine).toContain("Persian");
  });

  test("floating FABs present", async ({ page }) => {
    await expect(page.locator(".fab-wa")).toBeVisible();
    await expect(page.locator(".fab-call")).toBeVisible();
    await expect(page.locator(".fab-map")).toBeVisible();
  });

  test("no em-dash anywhere visible", async ({ page }) => {
    const body = await page.locator("body").innerText();
    expect(body).not.toContain("—");
    expect(body).not.toContain("–");
  });
});
