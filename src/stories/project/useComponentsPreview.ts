import { useEffect, useRef, useState } from "react";
import type { ComponentEntry } from "./componentsAnalysis";
import type { ComponentSamples } from "./componentsSamples";
import { previewOf, type ComponentPreview } from "./componentsStories";

/** Builds the preview only when its card comes near the screen. */
export function useComponentsPreview(
  entry: ComponentEntry,
  samples: ComponentSamples,
) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<ComponentPreview | null>(null);
  const [frameOpen, setFrameOpen] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return;
        setPreview(previewOf(entry, samples));
        observer.disconnect();
      },
      { rootMargin: "600px" },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [entry, samples]);

  return {
    boxRef,
    preview,
    frameOpen,
    openFrame: () => setFrameOpen(true),
    resetKey: () => entry.path,
  };
}
