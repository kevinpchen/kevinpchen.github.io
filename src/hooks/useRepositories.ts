import { useCallback, useEffect, useState } from "react";
import {
  buildRepositoryCollection,
  curateRepositories,
  FEATURED_REPOSITORY_FALLBACKS,
  includesAllFeaturedRepositories,
  parseGitHubRepository,
  type Repository,
  type RepositoryStatus,
} from "../data/repositories";

const GITHUB_USERNAME = "kevinpchen";
const EVEROS_TOOLS_REPOSITORY_ID = 1204967950;
const REQUEST_TIMEOUT_MS = 8_000;

const USER_REPOSITORIES_URL =
  `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
const EVEROS_TOOLS_URL =
  `https://api.github.com/repositories/${EVEROS_TOOLS_REPOSITORY_ID}`;

type FetchImplementation = typeof fetch;

type RepositorySourceResult = Readonly<{
  repositories: readonly Repository[];
  complete: boolean;
}>;

export type RepositoryLoadResult = Readonly<{
  repos: Repository[];
  status: Exclude<RepositoryStatus, "loading">;
}>;

export type UseRepositoriesResult = Readonly<{
  repos: Repository[];
  status: RepositoryStatus;
  retry: () => void;
}>;

const fetchJson = async (
  url: string,
  parentSignal: AbortSignal,
  fetchImplementation: FetchImplementation
) => {
  const controller = new AbortController();
  const abortFromParent = () => controller.abort(parentSignal.reason);
  const timeout = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  if (parentSignal.aborted) {
    abortFromParent();
  } else {
    parentSignal.addEventListener("abort", abortFromParent, { once: true });
  }

  try {
    const response = await fetchImplementation(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub request failed with status ${response.status}.`);
    }

    return await response.json() as unknown;
  } finally {
    globalThis.clearTimeout(timeout);
    parentSignal.removeEventListener("abort", abortFromParent);
  }
};

const fetchUserRepositories = async (
  signal: AbortSignal,
  fetchImplementation: FetchImplementation
): Promise<RepositorySourceResult> => {
  const payload = await fetchJson(USER_REPOSITORIES_URL, signal, fetchImplementation);
  if (!Array.isArray(payload)) {
    throw new Error("GitHub returned an invalid repository list.");
  }

  const repositories = payload
    .map(parseGitHubRepository)
    .filter((repository): repository is Repository => repository !== null);

  return {
    repositories,
    complete: repositories.length > 0 && repositories.length === payload.length,
  };
};

const fetchEverosRepository = async (
  signal: AbortSignal,
  fetchImplementation: FetchImplementation
): Promise<RepositorySourceResult> => {
  const payload = await fetchJson(EVEROS_TOOLS_URL, signal, fetchImplementation);
  const repository = parseGitHubRepository(payload);
  if (!repository) {
    throw new Error("GitHub returned invalid data for the external repository.");
  }

  return { repositories: [repository], complete: true };
};

export const loadRepositories = async (
  signal: AbortSignal,
  fetchImplementation: FetchImplementation = fetch
): Promise<RepositoryLoadResult> => {
  const settled = await Promise.allSettled([
    fetchUserRepositories(signal, fetchImplementation),
    fetchEverosRepository(signal, fetchImplementation),
  ]);

  const successfulSources = settled.filter(
    (result): result is PromiseFulfilledResult<RepositorySourceResult> =>
      result.status === "fulfilled"
  );
  const liveRepositories = successfulSources.flatMap(
    ({ value }) => value.repositories
  );
  const allSourcesComplete =
    successfulSources.length === settled.length &&
    successfulSources.every(({ value }) => value.complete) &&
    includesAllFeaturedRepositories(liveRepositories);

  const status: RepositoryLoadResult["status"] =
    liveRepositories.length === 0
      ? "offline"
      : allSourcesComplete
        ? "live"
        : "partial";

  return {
    repos: buildRepositoryCollection(liveRepositories),
    status,
  };
};

export const useRepositories = (): UseRepositoriesResult => {
  const [repos, setRepos] = useState<Repository[]>(() =>
    curateRepositories(FEATURED_REPOSITORY_FALLBACKS)
  );
  const [status, setStatus] = useState<RepositoryStatus>("loading");
  const [requestVersion, setRequestVersion] = useState(0);

  const retry = useCallback(() => {
    setRequestVersion((version) => version + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setStatus("loading");

    loadRepositories(controller.signal)
      .then((result) => {
        if (!active) {
          return;
        }

        setRepos(result.repos);
        setStatus(result.status);
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setRepos(curateRepositories(FEATURED_REPOSITORY_FALLBACKS));
        setStatus("offline");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [requestVersion]);

  return { repos, status, retry };
};
