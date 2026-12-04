import { useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { hostPage } from "@/flows/_mocks/contentPages";

/** Host page data: the host by :id from the mock catalog, shaped by the preview state. */
export function useHostScreenData() {
  const { id } = useParams({ strict: false });
  const variant = usePreviewVariant();
  return useMemo(() => hostPage(id ?? "mateo-torres", variant), [id, variant]);
}
