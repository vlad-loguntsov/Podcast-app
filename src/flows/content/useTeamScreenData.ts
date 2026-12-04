import { useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { teamPage } from "@/flows/_mocks/content";

/** Team page data: the team by :id from the mock catalog, shaped by the preview state. */
export function useTeamScreenData() {
  const { id } = useParams({ strict: false });
  const variant = usePreviewVariant();
  return useMemo(() => teamPage(id ?? "hawks", variant), [id, variant]);
}
