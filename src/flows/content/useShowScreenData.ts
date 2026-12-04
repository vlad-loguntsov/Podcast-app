import { useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { showPage } from "@/flows/_mocks/contentPages";

/** Show page data: the show by :id from the mock catalog, shaped by the preview state. */
export function useShowScreenData() {
  const { id } = useParams({ strict: false });
  const variant = usePreviewVariant();
  return useMemo(
    () => showPage(id ?? "hawks-film-room", variant),
    [id, variant],
  );
}
