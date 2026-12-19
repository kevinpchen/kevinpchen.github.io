import { expect, test } from "@playwright/test";
import { externalRepository, mockRepositories, userRepositories } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await mockRepositories(page);
});

for (const hash of ["#/", "#/projects/alphadomi"]) {
  test(`keyboard skip link preserves ${hash} and focuses content`, async ({ page }) => {
    await page.goto(`/${hash}`);
    const historyLength = await page.evaluate(() => history.length);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    await expect(page).toHaveURL(new RegExp(hash.replaceAll("/", "\\/") + "$"));
    expect(await page.evaluate(() => history.length)).toBe(historyLength);
  });
}

test("home logo returns to top when already on home", async ({ page }) => {
  await page.goto("/#/");
  await page.getByRole("button", { name: "./ contact", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  await expect(page.getByRole("button", { name: "./ contact", exact: true })).toHaveAttribute("aria-current", "location");
  await page.getByRole("link", { name: "~/kevinpchen", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("experience matches the current résumé", async ({ page }) => {
  await page.goto("/#/");
  const entries = page.locator("#experience .timeline-item");
  await expect(entries).toHaveCount(4);
  await expect(entries.locator("h3")).toHaveText([
    "AI Engineer Intern@ EverMind AI",
    "Research Intern@ Aureka Biotechnologies",
    "Machine Learning Engineer Apprentice@ A.I. for Scientific Research at NYU",
    "Backend Software Engineer Intern@ Trip.com Group",
  ]);
  await expect(entries.locator(".timeline-meta p")).toHaveText([
    "Jun 2026 - Aug 2026",
    "Jul 2025 - Aug 2025",
    "Jan 2024 - Sep 2024",
    "May 2024 - Aug 2024",
  ]);
  await expect(entries.locator("li")).toHaveCount(13);
  for (const [name, href] of [
    ["OpenClaw plugin", "https://github.com/EverMind-AI/Plugins/tree/main/openclaw"],
    ["Hermes plugin", "https://github.com/EverMind-AI/Plugins/tree/main/hermes"],
    ["A.I. for Scientific Research at NYU", "https://www.aifsr.com/divisions/innovation-group"],
  ]) {
    await expect(entries.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
});

test("section navigation marks the selected section during smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#/");
  for (const label of ["./ projects", "./ experience", "./ music", "./ contact"]) {
    const button = page.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-current", "location");
  }
});

test("Back and Forward restore both pages' scroll positions", async ({ page }) => {
  await page.goto("/#/");
  const projectLink = page.locator('.project-action a[href="#/projects/alphadomi"]');
  await projectLink.scrollIntoViewIfNeeded();
  const homePosition = await page.evaluate(() => window.scrollY);
  await projectLink.click();
  await expect(page).toHaveURL(/#\/projects\/alphadomi$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.getByRole("button", { name: "./ gallery", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  const projectPosition = await page.evaluate(() => window.scrollY);
  await page.goBack();
  await expect(page).toHaveURL(/#\/$/);
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - homePosition)).toBeLessThan(3);
  await page.goForward();
  await expect(page).toHaveURL(/#\/projects\/alphadomi$/);
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - projectPosition)).toBeLessThan(3);
});

test("all direct project links load and unknown slugs resolve home", async ({ page }) => {
  for (const [slug, title] of [
    ["alphadomi", "AlphaDoMi"],
    ["community-programs", "Teaching, Coaching, and Community Programs"],
    ["music-map-of-china", "Musical Map of China"],
  ]) {
    await page.goto(`/#/projects/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.locator(".project-lead-media img")).toHaveAttribute("loading", "eager");
  }
  await page.goto("/#/projects/not-a-project");
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kevin P Chen");
});

test("next-project and home links preserve route navigation", async ({ page }) => {
  await page.goto("/#/projects/alphadomi");
  await page.getByRole("link", { name: /Open next project/ }).click();
  await expect(page).toHaveURL(/#\/projects\/community-programs$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Teaching, Coaching, and Community Programs");
  await page.getByRole("link", { name: /Back to home/ }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kevin P Chen");
});

test("awards images wait until opened and state survives a project visit", async ({ page }) => {
  const awardRequests: string[] = [];
  page.on("request", (request) => {
    if (/music-(cello-certificate|rome-prize|global-genius|uk-first-prize|composition-award|lcmc-special-mention|nygcma-plaque)\.webp/.test(request.url())) {
      awardRequests.push(request.url());
    }
  });
  await page.goto("/#/");
  await expect(page.locator("#music-awards-panel img")).toHaveCount(0);
  await page.getByRole("button", { name: /View Awards/ }).scrollIntoViewIfNeeded();
  expect(awardRequests).toHaveLength(0);
  await page.getByRole("button", { name: /View Awards/ }).click();
  await expect(page.locator("#music-awards-panel img")).toHaveCount(7);
  await expect(page.getByRole("button", { name: /Hide Awards/ })).toHaveAttribute("aria-expanded", "true");
  await page.locator('.project-action a[href="#/projects/alphadomi"]').click();
  await page.goBack();
  await expect(page.getByRole("button", { name: /Hide Awards/ })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: /Hide Awards/ }).click();
  await expect(page.locator("#music-awards-panel")).toHaveAttribute("aria-hidden", "true");
});

test("live repositories keep curation and deduplicate renamed entries", async ({ page }) => {
  await page.route("https://api.github.com/**", (route) => route.fulfill({
    json: route.request().url().includes("/users/")
      ? [...userRepositories, externalRepository]
      : { ...externalRepository, name: "Renamed-Tools", full_name: "EverMind-AI/Renamed-Tools", html_url: "https://github.com/EverMind-AI/Renamed-Tools" },
  }));
  await page.goto("/#/");
  await expect(page.locator(".repo-row")).toHaveCount(6);
  await expect(page.locator(".repo-row h3")).toHaveText([
    "Alpha-DoMi", "EverMind's EverOS Plugins", "gittuf", "darnit", "Another-Project", "Example-Project",
  ]);
  await expect(page.locator(".repo-row").nth(1)).toHaveAttribute("href", "https://github.com/EverMind-AI/Renamed-Tools");
  await expect(page.locator(".repo-row").nth(2)).toContainText("I am an active contributor");
  const darnit = page.locator('.repo-row[href="https://github.com/kevinpchen/darnit"]');
  await expect(darnit.locator("p")).toContainText("OpenSSF Baseline");
  await expect(darnit.locator(".repo-meta")).toHaveText("Python");
});

test("one failed GitHub endpoint preserves the other source", async ({ page }) => {
  await page.route("https://api.github.com/**", (route) => route.fulfill(
    route.request().url().includes("/users/")
      ? { json: userRepositories }
      : { status: 403, json: { message: "API rate limit exceeded" } }
  ));
  await page.goto("/#/");
  await expect(page.locator(".repo-row")).toHaveCount(6);
  await expect(page.getByRole("button", { name: /retry/i })).toBeVisible();
  await expect(page.locator(".repo-row")).toContainText(["Alpha-DoMi", "EverMind's EverOS Plugins", "gittuf", "darnit", "Another-Project", "Example-Project"]);
});

test("offline fallback stays usable and retry recovers", async ({ page }) => {
  let offline = true;
  await page.route("https://api.github.com/**", (route) => offline
    ? route.abort("internetdisconnected")
    : route.fulfill({ json: route.request().url().includes("/users/") ? userRepositories : externalRepository }));
  await page.goto("/#/");
  await expect(page.locator(".repo-row")).toHaveCount(4);
  await expect(page.getByRole("button", { name: /retry/i })).toBeVisible();
  await expect(page.locator(".repo-row h3")).toHaveText(["Alpha-DoMi", "EverMind's EverOS Plugins", "gittuf", "darnit"]);
  await expect(page.locator(".repo-row").last()).toContainText("OpenSSF Baseline");
  offline = false;
  await page.getByRole("button", { name: /retry/i }).click();
  await expect(page.locator(".repo-row")).toHaveCount(6);
  await expect(page.getByRole("button", { name: /retry/i })).toHaveCount(0);
});

test("malformed API responses fall back safely", async ({ page }) => {
  await page.route("https://api.github.com/**", (route) => route.fulfill({
    json: route.request().url().includes("/users/")
      ? [{ ...userRepositories[0], html_url: "javascript:alert(1)" }, { id: "invalid" }]
      : { message: "Unexpected response" },
  }));
  await page.goto("/#/");
  await expect(page.locator(".repo-row")).toHaveCount(4);
  await expect(page.getByRole("button", { name: /retry/i })).toBeVisible();
  expect(await page.locator(".repo-row").evaluateAll((links) => links.every((link) =>
    link.getAttribute("href")?.startsWith("https://github.com/")))).toBe(true);
});

test("a stalled request times out without losing available repositories", async ({ page }) => {
  await page.clock.install();
  await page.route("https://api.github.com/**", (route) => {
    if (route.request().url().includes("/users/")) return route.fulfill({ json: userRepositories });
    // Leave the external request pending to exercise its real timeout/abort path.
  });
  await page.goto("/#/");
  await expect(page.locator(".repo-row")).toHaveCount(4);
  await page.clock.fastForward(8100);
  await expect(page.locator(".repo-row")).toHaveCount(6);
  await expect(page.getByRole("button", { name: /retry/i })).toBeVisible();
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`all routes fit ${width}px and images reserve space`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const hash of ["#/", "#/projects/alphadomi", "#/projects/community-programs", "#/projects/music-map-of-china"]) {
      await page.goto(`/${hash}`);
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const measurements = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        dimensions: [...document.images].every((image) =>
          Number(image.getAttribute("width")) > 0 && Number(image.getAttribute("height")) > 0),
        titleFits: (() => {
          const rect = document.querySelector("h1")!.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= window.innerWidth;
        })(),
      }));
      expect(measurements).toEqual({ overflow: 0, dimensions: true, titleFits: true });
    }
    expect(errors).toEqual([]);
  });
}

test("reduced motion keeps scroll sections stationary", async ({ page }) => {
  await page.goto("/#/");
  await page.getByRole("button", { name: "./ music", exact: true }).click();
  await expect.poll(() => page.locator(".scroll-fade-content").evaluateAll((nodes) =>
    nodes.every((node) => {
      const style = getComputedStyle(node);
      return style.opacity === "1" && ["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(style.transform);
    }))).toBe(true);
});
