import { expect, test } from "@playwright/test";

function isolatedTestAddress(isMobile: boolean) {
  const suffix = Math.floor(Math.random() * 200) + 20;
  return isMobile ? `198.51.100.${suffix}` : `203.0.113.${suffix}`;
}

test("reports a healthy non-cached release service", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.status()).toBe(200);
  expect(response.headers()["cache-control"]).toBe("no-store");
  await expect(response.json()).resolves.toEqual({
    status: "ok",
    service: "meadowlyn-grove-web",
    phase: "phase-2-mvp",
  });
});

test("completes the villa discovery to portfolio case study journey", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the villas" }).click();
  await expect(page).toHaveURL(/\/villas$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Made for the way/ }),
  ).toBeVisible();

  await page.getByRole("link", { name: /View villa details/ }).click();
  await expect(page).toHaveURL(/\/villas\/villa-courtyard-01$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "The Courtyard Villa" }),
  ).toBeVisible();

  await page
    .getByRole("link", { name: "View the portfolio case study" })
    .click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /A thoughtful way to explore/,
    }),
  ).toBeVisible();
});

test("keeps the portfolio case study local to the app", async ({ page }) => {
  await page.goto("/portfolio");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /A thoughtful way to explore/,
    }),
  ).toBeVisible();
  await expect(
    page.getByText(/Meadowlyn Grove is a fictional concept/),
  ).toBeVisible();
});

test("recovers from an unknown route", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "This path leads elsewhere." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Life, with room/ }),
  ).toBeVisible();
});

test("keeps footer policy navigation connected", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await footer.getByRole("link", { name: "Accessibility" }).click();
  await expect(page).toHaveURL(/\/accessibility$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Designed for clear and inclusive exploration/,
    }),
  ).toBeVisible();

  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Privacy" })
    .click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Clear choices. Respectful handling/,
    }),
  ).toBeVisible();
});

test("explains assistant processing and privacy-limited diagnostics", async ({
  page,
}) => {
  await page.goto("/privacy");
  await expect(
    page.getByRole("heading", { name: "Assistant and service diagnostics" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      /question, answer, recording, session ID, or contact details/,
    ),
  ).toBeVisible();
  await expect(
    page.getByText(/random request ID and a short salted client hash/),
  ).toBeVisible();
});

test("rejects unreadable, cross-origin, and automated enquiry requests", async ({
  request,
}, testInfo) => {
  const testAddress = isolatedTestAddress(
    testInfo.project.name.includes("mobile"),
  );
  const unreadable = await request.post("/api/enquiries", {
    data: "not-json",
    headers: {
      "content-type": "application/json",
      "x-real-ip": testAddress,
    },
  });
  expect(unreadable.status()).toBe(400);

  const crossOrigin = await request.post("/api/enquiries", {
    data: {},
    headers: {
      origin: "https://example.invalid",
      "x-real-ip": testAddress,
    },
  });
  expect(crossOrigin.status()).toBe(403);

  const automated = await request.post("/api/enquiries", {
    data: {
      intent: "general-enquiry",
      fullName: "Preview Visitor",
      email: "visitor@example.com",
      consent: true,
      sourcePath: "/contact",
      website: "",
      startedAt: Date.now(),
    },
    headers: {
      "x-real-ip": testInfo.project.name.includes("mobile")
        ? "198.51.100.11"
        : "198.51.100.10",
    },
  });
  expect(automated.status()).toBe(422);
  await expect(automated.json()).resolves.toMatchObject({
    message: "The request could not be accepted. Please try again.",
  });
});

test("accepts a valid preview enquiry without external delivery", async ({
  request,
}, testInfo) => {
  const testAddress = isolatedTestAddress(
    testInfo.project.name.includes("mobile"),
  );
  const response = await request.post("/api/enquiries", {
    data: {
      intent: "general-enquiry",
      fullName: "Preview Visitor",
      email: "visitor@example.com",
      consent: true,
      sourcePath: "/contact",
      website: "",
      startedAt: Date.now() - 5_000,
    },
    headers: {
      "x-real-ip": testAddress,
    },
  });
  expect(response.status()).toBe(200);
  const body = (await response.json()) as {
    deliveryState: string;
    reference: string;
  };
  expect(body.deliveryState).toBe("preview-only");
  expect(body.reference).toMatch(/^AG-\d{8}-[A-Z0-9]{8}$/);
});
