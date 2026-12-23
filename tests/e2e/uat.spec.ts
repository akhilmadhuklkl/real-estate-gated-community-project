import { expect, test, type Page } from "@playwright/test";

const publicRoutes = [
  "/",
  "/community",
  "/villas",
  "/villas/villa-courtyard-01",
  "/amenities",
  "/master-plan",
  "/gallery",
  "/location",
  "/specifications",
  "/contact",
  "/accessibility",
  "/privacy",
] as const;

const isHostedPreview = new URL(
  process.env.BASE_URL ?? "http://127.0.0.1:3000",
).hostname.endsWith(".vercel.app");

function isPreviewToolbarCspNoise(message: string) {
  // The hosting preview toolbar injects this script. The application CSP is
  // expected to block it, so only this exact platform-generated error is noise.
  return (
    isHostedPreview &&
    message.includes("https://vercel.live/_next-live/feedback/feedback.js") &&
    message.includes("Content Security Policy")
  );
}

async function collectInternalLinks(page: Page) {
  return page.locator('a[href^="/"]').evaluateAll((links) =>
    Array.from(
      new Set(
        links
          .map((link) => link.getAttribute("href"))
          .filter((href): href is string => Boolean(href))
          .map((href) => href.split("#")[0])
          .filter(Boolean),
      ),
    ),
  );
}

test("passes the published-route UAT audit", async ({ page, request }) => {
  test.setTimeout(120_000);
  const failures: string[] = [];
  const internalLinks = new Set<string>();

  page.on("pageerror", (error) =>
    failures.push(`Browser error: ${error.message}`),
  );
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !isPreviewToolbarCspNoise(message.text())
    ) {
      failures.push(`Console error: ${message.text()}`);
    }
  });

  for (const route of publicRoutes) {
    const response = await page.goto(route);
    expect(response?.status(), `${route} should render successfully`).toBe(200);
    await expect(
      page.locator("h1"),
      `${route} should have one page heading`,
    ).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveTitle(/Thalivoryn Grove/);

    const images = page.locator("img");
    for (let index = 0; index < (await images.count()); index += 1) {
      const image = images.nth(index);
      await image.scrollIntoViewIfNeeded();
      try {
        await expect
          .poll(
            () =>
              image.evaluate(
                (element) =>
                  (element as HTMLImageElement).complete &&
                  (element as HTMLImageElement).naturalWidth > 0,
              ),
            { timeout: 15_000 },
          )
          .toBe(true);
      } catch {
        failures.push(
          `${route} failed to load ${
            (await image.getAttribute("src")) ?? "unknown image"
          }`,
        );
      }
    }
    await page.evaluate(() => window.scrollTo({ top: 0 }));

    for (const href of await collectInternalLinks(page)) {
      internalLinks.add(href);
    }
  }

  for (const href of internalLinks) {
    const response = href.toLowerCase().endsWith(".pdf")
      ? await request.head(href)
      : await request.get(href);
    expect(
      response.status(),
      `${href} should be a valid internal destination`,
    ).toBeLessThan(400);
  }

  expect(failures).toEqual([]);
});

test("closes compact navigation after moving to another page", async ({
  page,
}, testInfo) => {
  test.skip(
    !testInfo.project.name.includes("mobile"),
    "Compact navigation check",
  );

  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Community" })
    .click();

  await expect(page).toHaveURL(/\/community$/);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("body")).toHaveAttribute("data-menu-open", "false");
});

test("keeps anchored visit content clear of the fixed header", async ({
  page,
}) => {
  await page.goto("/contact#schedule-visit");
  const target = page.locator("#schedule-visit");
  await expect(target).toBeVisible();

  const targetTop = await target.evaluate(
    (element) => element.getBoundingClientRect().top,
  );
  expect(targetTop).toBeGreaterThanOrEqual(72);
});
