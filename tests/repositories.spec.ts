import { expect, test } from "@playwright/test";
import {
  buildRepositoryCollection,
  parseGitHubRepository,
  type Repository,
} from "../src/data/repositories";
import { loadRepositories } from "../src/hooks/useRepositories";
import { externalRepository, userRepositories } from "./fixtures";

test("repositories from different owners retain their own identity", () => {
  const source = parseGitHubRepository(userRepositories[1])!;
  const namesake: Repository = {
    ...source, id: 123, fullName: "someone/gittuf", canonicalName: "someone/gittuf",
    htmlUrl: "https://github.com/someone/gittuf", description: "An unrelated repository.",
  };
  const repos = buildRepositoryCollection([source, namesake]);
  expect(repos.filter((repo) => repo.name === "gittuf")).toHaveLength(2);
  expect(repos.find((repo) => repo.id === 123)?.description).toBe("An unrelated repository.");
});

test("rea and AI Radar stay hidden even with room in the list", () => {
  const hidden = userRepositories
    .filter((repo) => ["rea", "AI-Product-Radar"].includes(repo.name))
    .map((repo) => parseGitHubRepository(repo)!);
  expect(buildRepositoryCollection(hidden).map((repo) => repo.name)).toEqual([
    "Alpha-DoMi", "EverOS-Tools", "gittuf", "darnit",
  ]);
});

test("malformed and mismatched repository URLs cannot replace curated links", () => {
  for (const html_url of ["javascript:alert(1)", "https://example.com/repo", "https://github.com/someone/other"]) {
    expect(parseGitHubRepository({ ...externalRepository, html_url })).toBeNull();
  }
});

test("a missing featured repo makes a successful but incomplete response partial", async () => {
  const fetcher: typeof fetch = async (input) => Response.json(String(input).includes("/users/")
    ? userRepositories.filter((repo) => repo.name !== "gittuf") : externalRepository);
  const result = await loadRepositories(new AbortController().signal, fetcher);
  expect(result.status).toBe("partial");
  expect(result.repos.map((repo) => repo.displayName ?? repo.name).slice(0, 4)).toEqual([
    "Alpha-DoMi", "EverMind's EverOS Plugins", "gittuf", "darnit",
  ]);
});

test("cancellation aborts both pending requests", async () => {
  const controller = new AbortController();
  let aborted = 0;
  const fetcher: typeof fetch = async (_input, options) => new Promise((_resolve, reject) => {
    options?.signal?.addEventListener("abort", () => {
      aborted++;
      reject(new DOMException("Aborted", "AbortError"));
    }, { once: true });
  });
  const resultPromise = loadRepositories(controller.signal, fetcher);
  controller.abort();
  const result = await resultPromise;
  expect(aborted).toBe(2);
  expect(result.status).toBe("offline");
  expect(result.repos).toHaveLength(4);
});
