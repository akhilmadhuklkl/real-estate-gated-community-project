import { expect, test } from "@playwright/test";

test("publishes safe technical SEO signals", async ({ page, request }) => {
  const deploymentOrigin = process.env.BASE_URL ?? "http://localhost:3000";
  const canonicalOrigin = process.env.EXPECTED_SITE_URL ?? deploymentOrigin;
  const deploymentHostname = new URL(deploymentOrigin).hostname;
  const isPublicDeployment = !["localhost", "127.0.0.1", "::1"].includes(
    deploymentHostname,
  );

  await page.goto("/villas");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    new URL("/villas", canonicalOrigin).toString(),
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    new URL("/media/thalivoryn-grove/villa.png", canonicalOrigin).toString(),
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    isPublicDeployment ? /index/ : /noindex/,
  );
  const structuredData = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      "{}",
  ) as { "@graph"?: Array<{ "@type"?: string }> };
  expect(structuredData["@graph"]?.map((item) => item["@type"])).toEqual([
    "WebSite",
    "Residence",
  ]);

  const robotsResponse = await request.get("/robots.txt");
  expect(await robotsResponse.text()).toContain(
    isPublicDeployment ? "Allow: /" : "Disallow: /",
  );

  const sitemapResponse = await request.get("/sitemap.xml");
  const sitemapXml = await sitemapResponse.text();
  expect(sitemapXml).toContain("/villas/villa-courtyard-01");
  expect(sitemapXml).not.toContain("/api/");
});

test("shows the shared production shell", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: /Life, with room/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Explore the villas/ }),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Made for the way/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Everything within/ }),
  ).toBeVisible();
});

test("keeps the homepage within the viewport", async ({ page }) => {
  await page.goto("/");
  const sizes = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
  await expect(
    page.getByRole("link", { name: /View all residence details/ }),
  ).toHaveAttribute("href", "/villas");
  await expect(
    page.getByRole("link", { name: /View location details/ }),
  ).toHaveAttribute("href", "/location");
});

test("opens the mobile navigation", async ({ page }, testInfo) => {
  test.skip(
    !testInfo.project.name.includes("mobile"),
    "Mobile navigation check",
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("button", { name: "Close navigation" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Community", exact: true }),
  ).toBeVisible();
});

test("renders the production community story", async ({ page }) => {
  await page.goto("/community");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /A quieter kind of community living/,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Thoughtful from ground to garden/ }),
  ).toBeVisible();
  await expect(
    page.getByText("Original digital concept").first(),
  ).toBeVisible();
  await expect(page.getByText(/illustrative feature concept/)).toBeVisible();
  await expect(
    page
      .getByRole("banner")
      .getByRole("link", { name: "Thalivoryn Grove home" }),
  ).toBeVisible();
});

test("filters and selects the governed villa catalogue", async ({ page }) => {
  await page.goto("/villas");
  await expect(
    page.getByRole("heading", { level: 1, name: /Made for the way/ }),
  ).toBeVisible();
  await expect(page.getByText("2,800").first()).toBeVisible();
  await page.getByLabel("Area").selectOption("under-2500");
  await expect(
    page.getByRole("heading", { name: "Try another area or search term." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("button", { name: "Add to comparison" }).click();
  await expect(page.getByText("1 of 3 selected")).toBeVisible();
  await page.getByRole("button", { name: "Review comparison" }).click();
  const comparison = page.getByRole("dialog", { name: "Villa comparison" });
  await expect(comparison).toBeVisible();
  await expect(comparison.getByText("2,800 sq ft")).toBeVisible();
  await expect(comparison.getByText("Open comparison slot")).toHaveCount(2);
  await comparison
    .getByRole("button", { name: "Close villa comparison" })
    .click();
  await expect(comparison).not.toBeVisible();
});

test("renders the fictional portfolio villa detail", async ({ page }) => {
  await page.goto("/villas/villa-courtyard-01");
  await expect(
    page.getByRole("heading", { level: 1, name: "The Courtyard Villa" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Two considered levels." }),
  ).toBeVisible();
  await expect(page.getByText("Ground floor · 1,680 sq ft")).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Material choices, clearly referenced.",
    }),
  ).toBeVisible();
});

test("renders the fictional portfolio amenities experience", async ({
  page,
}) => {
  await page.goto("/amenities");
  await expect(
    page.getByRole("heading", { level: 1, name: /Room for the rituals/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Garden pavilion" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Smart security" }),
  ).toBeVisible();
  await expect(
    page.getByText("Delivery state: confirmation pending").first(),
  ).toBeVisible();
  await expect(page.getByText(/Six shared amenities are named/)).toBeVisible();
});

test("operates the accessible master plan viewer", async ({ page }) => {
  await page.goto("/master-plan");
  await expect(
    page.getByRole("heading", { level: 1, name: /A place designed/ }),
  ).toBeVisible();
  await expect(page.getByText("plot availability")).toBeVisible();
  await page.getByRole("button", { name: "Show Shuttle court" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Shuttle court" }),
  ).toBeVisible();
  await expect(page.getByText(/No sport, dimensions/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: /View amenity details/ }),
  ).toHaveAttribute("href", "/amenities#amenity-list");
});

test("filters and opens the governed media gallery", async ({ page }) => {
  await page.goto("/gallery");
  await expect(
    page.getByRole("heading", { level: 1, name: /A closer look/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Floor plans" }).click();
  await expect(page.getByText("Showing 2 of 8")).toBeVisible();
  await page
    .getByRole("button", { name: "Open Ground-floor planning reference" })
    .click();
  await expect(
    page.getByRole("dialog").getByRole("heading", {
      name: "Ground-floor planning reference",
    }),
  ).toBeVisible();
  await expect(page.getByText("Revision date not supplied")).toBeVisible();
  await page.getByRole("button", { name: /Close/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("filters the source-backed location directory", async ({ page }) => {
  await page.goto("/location");
  await expect(
    page.getByRole("heading", { level: 1, name: /Everything within/ }),
  ).toBeVisible();
  await expect(page.getByText("Fictional portfolio example")).toBeVisible();
  await expect(
    page.getByText(/no real destination|no external directions/i).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Healthcare" }).click();
  await expect(page.locator(".location-results")).toContainText(
    /Showing 1 of 6/,
  );
  const landmarkList = page.getByRole("list");
  await expect(
    landmarkList.getByRole("heading", { name: "Multi-speciality hospital" }),
  ).toBeVisible();
  await expect(
    landmarkList.getByRole("heading", { name: "IES Education City" }),
  ).toHaveCount(0);
});

test("validates and completes the preview enquiry flow", async ({
  page,
}, testInfo) => {
  const addressSuffix = Math.floor(Math.random() * 200) + 20;
  await page.setExtraHTTPHeaders({
    "x-real-ip": testInfo.project.name.includes("mobile")
      ? `198.51.100.${addressSuffix}`
      : `203.0.113.${addressSuffix}`,
  });
  await page.goto("/contact");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /See how enquiry journeys work/,
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Prepare enquiry" }).click();
  await expect(page.locator(".form-alert--error")).toContainText(
    "Complete the required fields",
  );

  await page.getByLabel("Full name").fill("Akhil");
  await page.getByLabel("Email address").fill("akhil@example.com");
  await page.getByLabel(/I agree to prepare/).check();
  await page.waitForTimeout(5_000);
  await page.getByRole("button", { name: "Prepare enquiry" }).click();

  await expect(page.getByRole("status")).toContainText(
    "This private preview validates the flow",
  );
  await expect(page.getByRole("status")).toContainText(/AG-\d{8}-[A-Z0-9]{8}/);
});

test("reveals visit-specific fields", async ({ page }) => {
  await page.goto("/contact#schedule-visit");
  await page.getByLabel("Plan a site visit").check();
  await expect(page.getByLabel("Preferred visit date")).toBeVisible();
  await expect(page.getByLabel("Preferred time")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Prepare visit request" }),
  ).toBeVisible();
});

test("keeps contact actions safe for the fictional portfolio", async ({
  page,
}) => {
  await page.goto("/contact#contact-actions-title");

  const sizes = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
  const headingTop = await page
    .getByRole("heading", { name: "Details when you need them." })
    .evaluate((heading) => heading.getBoundingClientRect().top);
  expect(headingTop).toBeGreaterThanOrEqual(75);

  await expect(
    page.getByRole("link", { name: /View case study/ }).first(),
  ).toHaveAttribute("href", "/portfolio");
  await expect(
    page.getByText("Disabled in portfolio mode").first(),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Open WhatsApp/ })).toHaveCount(
    0,
  );
  await expect(
    page.getByRole("link", { name: /954|98954|info@/i }),
  ).toHaveCount(0);
});

test("emits a non-personal contact action event", async ({ page }) => {
  await page.goto("/contact");
  await page.evaluate(() => {
    (
      window as Window & { capturedContactAction?: unknown }
    ).capturedContactAction = null;
    window.addEventListener("thalivoryn:contact-action", (event) => {
      sessionStorage.setItem(
        "captured-contact-action",
        JSON.stringify((event as CustomEvent).detail),
      );
    });
  });

  await page
    .getByRole("link", { name: /View case study/ })
    .first()
    .click();

  const event = await page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("captured-contact-action") ?? "null"),
  );
  expect(event).toEqual({
    event: "contact_action",
    action: "brochure",
    label: "portfolio_case_study",
    location: "contact_action_panel",
  });
});
