import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { clamp, subscribeToViewport } from "../lib/viewport";

export function ScrollFadeSection({ children, className = "", as: Component = "div" }: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({});

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const height = window.innerHeight || 1;
      const enter = clamp((height * 0.88 - rect.top) / (height * 0.34), 0, 1);
      const exit = reducedMotion ? 0 : clamp(
        (height * 0.12 - rect.top) / Math.max(rect.height, height * 0.9), 0, 1
      );
      const y = reducedMotion ? 0 : (1 - enter) * 16 - exit * 8;
      const next = { opacity: 1 - exit * 0.18, transform: `translate3d(0, ${y}px, 0)` };
      setStyle((previous) => previous.opacity === next.opacity && previous.transform === next.transform
        ? previous : next);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: [0, 0.08] });
    observer.observe(node);
    update();
    const unsubscribe = subscribeToViewport(update);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [reducedMotion]);

  return (
    <Component
      ref={(node: HTMLElement | null) => { ref.current = node; }}
      className={`scroll-fade ${isVisible ? "is-visible" : ""} ${className}`.trim()}
    >
      <div className="scroll-fade-content" style={style}>{children}</div>
    </Component>
  );
}
