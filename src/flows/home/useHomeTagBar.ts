import type { HomeTagItem } from "./HomeTagBar.types";

/**
 * The tag bar is a single-choice ToggleGroup: its value is the tag that is
 * on. Pressing the tag that is already on sends an empty value, which is
 * ignored, so one tag always stays on.
 */
export function useHomeTagBar(tags: HomeTagItem[]) {
  const value = tags.find((tag) => tag.active)?.id ?? "";
  const onValueChange = (next: string) => {
    if (!next) return;
    tags.find((tag) => tag.id === next)?.onSelect();
  };
  return { value, onValueChange };
}
