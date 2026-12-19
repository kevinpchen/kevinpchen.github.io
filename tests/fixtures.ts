import type { Page } from "@playwright/test";

const repository = (id: number, fullName: string, description: string) => ({
  id,
  name: fullName.split("/")[1],
  full_name: fullName,
  html_url: `https://github.com/${fullName}`,
  description,
  language: "TypeScript",
});

export const userRepositories = [
  repository(726385344, "kevinpchen/Alpha-DoMi", "Assistive music practice."),
  repository(1228361384, "kevinpchen/gittuf", "A security layer for Git repositories."),
  repository(1218138694, "kevinpchen/AI-Product-Radar", "AI product research."),
  repository(1427635738, "kevinpchen/rea", "Hidden project."),
  { ...repository(1427395930, "kevinpchen/darnit", "Upstream description."), language: null },
  repository(400, "kevinpchen/Another-Project", "Another project."),
  repository(500, "kevinpchen/Example-Project", "An example project."),
  repository(600, "kevinpchen/kevinpchen.github.io", "This portfolio."),
  repository(700, "kevinpchen/Math-Learning-Website", "Hidden project."),
];
export const externalRepository = repository(
  1204967950, "EverMind-AI/EverOS-Tools", "Tools for EverOS."
);

export async function mockRepositories(page: Page) {
  await page.route("https://api.github.com/**", (route) => route.fulfill({
    json: route.request().url().includes("/users/") ? userRepositories : externalRepository,
  }));
}
