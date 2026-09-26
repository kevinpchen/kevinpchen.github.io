import { FEATURED_PROJECTS } from "../data/portfolio";

export type Route = { kind: "home" } | { kind: "project"; slug: string };
export const HOME_HASH = "#/";

export const parseRoute = (hash: string): Route => {
  const slug = hash.match(/^#\/?projects\/([^/]+)\/?$/)?.[1];
  return slug && FEATURED_PROJECTS.some((project) => project.slug === slug)
    ? { kind: "project", slug }
    : { kind: "home" };
};

export const routeHash = (route: Route) =>
  route.kind === "project" ? `#/projects/${route.slug}` : HOME_HASH;
