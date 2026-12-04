import { useLocation, useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { tilePage } from "@/flows/_mocks/browseTiles";

const kinds = {
  leagues: "league",
  cities: "city",
  categories: "category",
} as const;

/**
 * Tile page data: the league, city or category by :id. The three routes share
 * this page; the kind comes from the address (/browse/<kind>/:id).
 */
export function useTileScreenData() {
  const { id } = useParams({ strict: false });
  const segment = useLocation({
    select: (location) => location.pathname.split("/")[2] ?? "leagues",
  });
  const variant = usePreviewVariant();
  const kind = kinds[segment as keyof typeof kinds] ?? "league";
  return useMemo(() => tilePage(kind, id ?? "", variant), [kind, id, variant]);
}
