export type Repository = Readonly<{
  id: number;
  name: string;
  fullName: string;
  canonicalName: string;
  aliases: readonly string[];
  description: string | null;
  htmlUrl: string;
  language: string | null;
  displayName?: string;
}>;

export type RepositoryStatus = "loading" | "live" | "partial" | "offline";

export const MAX_VISIBLE_REPOSITORIES = 6;

type FeaturedRepository = Readonly<{
  repository: Repository;
  useFeaturedDescription?: boolean;
}>;

export const canonicalizeRepositoryName = (value: string) =>
  value
    .trim()
    .replace(/^https?:\/\/github\.com\//i, "")
    .replace(/\.git$/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();

const FEATURED_REPOSITORIES: readonly FeaturedRepository[] = [
  {
    repository: {
      id: 726385344,
      name: "Alpha-DoMi",
      fullName: "kevinpchen/Alpha-DoMi",
      canonicalName: "kevinpchen/alpha-domi",
      aliases: [],
      description: "Artificial Intelligence-based Musical Instrument Accompaniment System",
      htmlUrl: "https://github.com/kevinpchen/Alpha-DoMi",
      language: "Python",
    },
  },
  {
    repository: {
      id: 1204967950,
      name: "EverOS-Tools",
      fullName: "EverMind-AI/EverOS-Tools",
      canonicalName: "evermind-ai/everos-tools",
      aliases: ["evermind-ai/everos-plugins"],
      description:
        "Official EverOS developer tools for AI coding assistants: migrate EverOS Cloud callers from the v1 API to v2 (Python SDK and raw HTTP), with a scan-only impact report.",
      htmlUrl: "https://github.com/EverMind-AI/EverOS-Tools",
      language: "Python",
      displayName: "EverMind's EverOS Plugins",
    },
  },
  {
    repository: {
      id: 1228361384,
      name: "gittuf",
      fullName: "kevinpchen/gittuf",
      canonicalName: "kevinpchen/gittuf",
      aliases: [],
      description: "I am an active contributor to gittuf, a security layer for Git repositories.",
      htmlUrl: "https://github.com/kevinpchen/gittuf",
      language: "Go",
    },
    useFeaturedDescription: true,
  },
  {
    repository: {
      id: 1427395930,
      name: "darnit",
      fullName: "kevinpchen/darnit",
      canonicalName: "kevinpchen/darnit",
      aliases: [],
      description:
        "Checks repositories against the OpenSSF Baseline, suggests fixes for common issues, and generates signed attestations.",
      htmlUrl: "https://github.com/kevinpchen/darnit",
      language: "Python",
    },
    useFeaturedDescription: true,
  },
];

export const FEATURED_REPOSITORY_FALLBACKS: readonly Repository[] =
  FEATURED_REPOSITORIES.map(({ repository }) => repository);

export const HIDDEN_REPOSITORY_NAMES: ReadonlySet<string> = new Set([
  "rea",
  "ai-product-radar",
  "rottenpotatoes",
  "kevinpchen",
  "kevinpchen.github.io",
  "cs3113",
  "kevin-p-chen",
  "nyu-ai-school",
  "math-learning-website",
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isGitHubRepositoryUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.toLowerCase() === "github.com";
  } catch {
    return false;
  }
};

export const parseGitHubRepository = (value: unknown): Repository | null => {
  if (!isRecord(value)) {
    return null;
  }

  const { id, name, full_name: fullName, html_url: htmlUrl, description, language } = value;

  if (
    typeof id !== "number" ||
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof fullName !== "string" ||
    fullName.trim() === "" ||
    typeof htmlUrl !== "string" ||
    !isGitHubRepositoryUrl(htmlUrl) ||
    (description !== null && typeof description !== "string") ||
    (language !== null && typeof language !== "string")
  ) {
    return null;
  }

  const canonicalName = canonicalizeRepositoryName(fullName);
  const canonicalParts = canonicalName.split("/");
  if (
    canonicalParts.length !== 2 ||
    canonicalParts.some((part) => part === "") ||
    canonicalizeRepositoryName(htmlUrl) !== canonicalName ||
    name.trim().toLowerCase() !== canonicalParts[1]
  ) {
    return null;
  }

  return {
    id,
    name: name.trim(),
    fullName: fullName.trim(),
    canonicalName,
    aliases: [],
    description,
    htmlUrl,
    language,
  };
};

const identityNames = (repository: Repository) =>
  new Set(
    [repository.canonicalName, ...repository.aliases]
      .map(canonicalizeRepositoryName)
      .filter(Boolean)
  );

export const repositoriesShareIdentity = (left: Repository, right: Repository) => {
  if (left.id === right.id) {
    return true;
  }

  const leftNames = identityNames(left);
  return [...identityNames(right)].some((name) => leftNames.has(name));
};

export const includesAllFeaturedRepositories = (
  repositories: readonly Repository[]
) =>
  FEATURED_REPOSITORY_FALLBACKS.every((featured) =>
    repositories.some((repository) =>
      repositoriesShareIdentity(featured, repository)
    )
  );

const mergeAliases = (base: Repository, incoming: Repository) => {
  const currentName = canonicalizeRepositoryName(incoming.canonicalName);
  const aliases = new Set([
    ...base.aliases,
    ...incoming.aliases,
    base.canonicalName,
  ].map(canonicalizeRepositoryName));

  aliases.delete(currentName);
  aliases.delete("");
  return [...aliases];
};

const mergePair = (base: Repository, incoming: Repository): Repository => ({
  ...base,
  ...incoming,
  aliases: mergeAliases(base, incoming),
  description: incoming.description ?? base.description,
  language: incoming.language ?? base.language,
  displayName: base.displayName ?? incoming.displayName,
});

const findFeaturedConfiguration = (repository: Repository) =>
  FEATURED_REPOSITORIES.find(({ repository: featured }) =>
    repositoriesShareIdentity(featured, repository)
  );

const applyConfiguredMetadata = (repository: Repository): Repository => {
  if (repository.canonicalName === "kevinpchen/sbse-final-project") {
    return {
      ...repository,
      description:
        "I used a genetic algorithm to pick five browser widths for detecting layout bugs and compared it with random, greedy, and fixed-width selection.",
    };
  }

  const configuration = findFeaturedConfiguration(repository);
  if (!configuration) {
    return repository;
  }

  const configured = configuration.repository;
  const withAliases = mergePair(configured, repository);

  return {
    ...withAliases,
    description: configuration.useFeaturedDescription ? configured.description : withAliases.description,
    displayName: configured.displayName ?? withAliases.displayName,
  };
};

export const mergeRepositories = (
  liveRepositories: readonly Repository[],
  fallbacks: readonly Repository[] = FEATURED_REPOSITORY_FALLBACKS
) => {
  const merged: Repository[] = fallbacks.map((repository) => ({ ...repository }));

  liveRepositories.forEach((repository) => {
    const matchIndex = merged.findIndex((candidate) =>
      repositoriesShareIdentity(candidate, repository)
    );

    if (matchIndex === -1) {
      merged.push(repository);
      return;
    }

    merged[matchIndex] = mergePair(merged[matchIndex], repository);
  });

  return merged.map(applyConfiguredMetadata);
};

const priorityFor = (repository: Repository) => {
  const index = FEATURED_REPOSITORIES.findIndex(({ repository: featured }) =>
    repositoriesShareIdentity(featured, repository)
  );
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

export const curateRepositories = (
  repositories: readonly Repository[],
  limit = MAX_VISIBLE_REPOSITORIES
) => {
  const visible = mergeRepositories(repositories, []).filter(
    (repository) => !HIDDEN_REPOSITORY_NAMES.has(repository.name.toLowerCase())
  );

  const ordered = [...visible].sort((left, right) => {
    const priorityDifference = priorityFor(left) - priorityFor(right);
    if (priorityDifference !== 0) {
      return priorityDifference;
    }

    return (left.displayName ?? left.name).localeCompare(right.displayName ?? right.name);
  });

  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 0;
  return ordered.slice(0, safeLimit);
};

export const buildRepositoryCollection = (liveRepositories: readonly Repository[]) =>
  curateRepositories(mergeRepositories(liveRepositories));
