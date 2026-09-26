import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { parseRoute, routeHash } from "../lib/navigation";
import { requestViewportUpdate, subscribeToViewport } from "../lib/viewport";

type Entry = { key: string; hash: string; scrollY: number };
const makeEntry = (hash: string): Entry => ({ key: crypto.randomUUID(), hash, scrollY: 0 });
const savedEntry = (): Entry | undefined => {
  const entry = window.history.state?.portfolio;
  return entry && typeof entry.key === "string" && typeof entry.hash === "string"
    && Number.isFinite(entry.scrollY) ? entry : undefined;
};
const replaceEntry = (entry: Entry) => window.history.replaceState(
  { ...window.history.state, portfolio: entry }, "", entry.hash
);

export function useNavigation() {
  const [location, setLocation] = useState(() => ({
    route: parseRoute(window.location.hash), revision: 0, scrollY: 0, focus: false,
  }));
  const activeEntry = useRef<Entry>();
  const positions = useRef(new Map<string, number>());
  const restoring = useRef(true);

  useEffect(() => {
    const originalRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const selectEntry = (entry: Entry, focus: boolean) => {
      restoring.current = true;
      activeEntry.current = entry;
      setLocation((previous) => ({
        route: parseRoute(entry.hash), revision: previous.revision + 1,
        scrollY: positions.current.get(entry.key) ?? entry.scrollY, focus,
      }));
    };

    const syncHistory = (focus: boolean) => {
      const hash = routeHash(parseRoute(window.location.hash));
      const saved = savedEntry();
      const entry = saved?.hash === hash ? saved : makeEntry(hash);
      // Back/Forward can emit both popstate and hashchange for one entry.
      if (activeEntry.current?.key === entry.key && window.location.hash === hash) return;
      replaceEntry(entry);
      selectEntry(entry, focus);
    };

    const savePosition = () => {
      if (restoring.current || !activeEntry.current) return;
      positions.current.set(activeEntry.current.key, window.scrollY);
      activeEntry.current.scrollY = window.scrollY;
    };
    const persistPosition = () => {
      savePosition();
      if (activeEntry.current) replaceEntry(activeEntry.current);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#/"]');
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      event.preventDefault();
      persistPosition();
      const hash = routeHash(parseRoute(link.hash));
      const entry = makeEntry(hash);
      if (hash === window.location.hash) replaceEntry(entry);
      else window.history.pushState({ portfolio: entry }, "", hash);
      selectEntry(entry, true);
    };
    const onHistory = () => syncHistory(true);

    syncHistory(false);
    const unsubscribe = subscribeToViewport(savePosition);
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);
    window.addEventListener("pagehide", persistPosition);
    return () => {
      unsubscribe();
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
      window.removeEventListener("pagehide", persistPosition);
      window.history.scrollRestoration = originalRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.focus) document.getElementById("main-content")?.focus({ preventScroll: true });
      window.scrollTo({ top: location.scrollY, behavior: "instant" });
      restoring.current = false;
      requestViewportUpdate();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  return location.route;
}
