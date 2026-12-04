import { useLocation } from "@tanstack/react-router";
import { useContext } from "react";
import { PreviewStatesContext } from "./previewStatesContext";
import { setPreviewVariant, usePreviewVariant } from "./usePreviewVariant";

export function useDevBarPreview() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const previewStates = useContext(PreviewStatesContext);
  const selected = usePreviewVariant();
  const variant = previewStates?.includes(selected) ? selected : "default";

  function onVariantChange(next: string) {
    if (previewStates?.includes(next)) setPreviewVariant(pathname, next);
  }

  return { previewStates, variant, onVariantChange };
}
