import { useLayoutEffect, useRef } from "react";

export function useDevBarHeight<T extends HTMLElement>(hidden: boolean) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const bar = ref.current;
    if (hidden || !bar) return;

    const root = document.documentElement;
    const publish = () => root.style.setProperty("--devbar-height", `${bar.getBoundingClientRect().height}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.setProperty("--devbar-height", "0px");
    };
  }, [hidden]);
  return ref;
}
