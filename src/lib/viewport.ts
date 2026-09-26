type ViewportListener = () => void;

const listeners = new Set<ViewportListener>();
let frame = 0;
let resizeObserver: ResizeObserver | undefined;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const requestViewportUpdate = () => {
  if (frame) return;
  frame = window.requestAnimationFrame(() => {
    frame = 0;
    listeners.forEach((listener) => listener());
  });
};

// One event/animation-frame subscription serves all scroll-driven UI.
export const subscribeToViewport = (listener: ViewportListener) => {
  if (listeners.size === 0) {
    window.addEventListener("scroll", requestViewportUpdate, { passive: true });
    window.addEventListener("resize", requestViewportUpdate);
    resizeObserver = new ResizeObserver(requestViewportUpdate);
    resizeObserver.observe(document.body);
  }
  listeners.add(listener);
  requestViewportUpdate();

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", requestViewportUpdate);
      window.removeEventListener("resize", requestViewportUpdate);
      resizeObserver?.disconnect();
      resizeObserver = undefined;
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };
};

export const getStableDocumentTop = (node: HTMLElement) => {
  const anchor = node.closest<HTMLElement>(".scroll-fade") ?? node;
  return anchor.getBoundingClientRect().top + window.scrollY;
};

export const getHeaderOffset = () => {
  const header = document.querySelector<HTMLElement>(".site-header");
  return (header?.offsetHeight ?? 80) + 16;
};

export const scrollToSection = (sectionId: string) => {
  const node = document.getElementById(sectionId);
  if (!node) return;
  const maxScrollTop = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
  const targetTop = sectionId === "contact"
    ? maxScrollTop
    : clamp(getStableDocumentTop(node) - getHeaderOffset(), 0, maxScrollTop);
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto" : "smooth";

  window.scrollTo({ top: window.scrollY, behavior: "auto" });
  window.requestAnimationFrame(() => window.scrollTo({ top: targetTop, behavior }));
};
