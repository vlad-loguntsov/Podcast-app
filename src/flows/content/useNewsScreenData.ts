import { useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { newsPage } from "@/flows/_mocks/contentPages";

/** News article data: the item by :id from the mock catalog, shaped by the preview state. */
export function useNewsScreenData() {
  const { id } = useParams({ strict: false });
  const variant = usePreviewVariant();
  return useMemo(() => newsPage(id ?? "n01", variant), [id, variant]);
}
