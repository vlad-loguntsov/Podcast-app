import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import type { NewsActionsSheetProps } from "@/shared/ui/NewsActionsSheet.types";
import type { NewsItemData, NewsItemProps } from "@/shared/ui/NewsCard.types";
import { longPressHandlers } from "@/shared/ui/longPress";
import { useShare } from "./useShare";

/**
 * News actions for any list of news cards and rows (PO 2026-12-03): ⋯ or a
 * long press opens the news actions sheet (Go to <team> · Share · Not
 * interested). Not interested hides the story from the list at once and
 * shows a toast with Undo (D20); hidden stories are simulated for the page
 * and reset with `key` (the preview state). On a team page, `teamId` drops
 * Go to for that team's own stories (the fan is already there). Returns the
 * card/row props builder, `isHidden` for the list filter and the sheet's
 * props.
 */
export function useNewsActions(key = "", teamId?: string) {
  const navigate = useNavigate();
  const share = useShare();
  // The story stays after the sheet closes, so it keeps its content while
  // it slides away; `open` says whether it shows.
  const [state, setState] = useState<{
    key: string;
    hidden: string[];
    open: boolean;
    story?: NewsItemData;
  }>({ key, hidden: [], open: false });
  const current: typeof state =
    state.key === key ? state : { key, hidden: [], open: false };

  const story = current.story;
  const setHidden = (id: string, hide: boolean) =>
    setState((prev) => {
      const base = prev.key === key ? prev : { key, hidden: [], open: false };
      return {
        ...base,
        open: false,
        hidden: hide
          ? [...base.hidden, id]
          : base.hidden.filter((hiddenId) => hiddenId !== id),
      };
    });
  const openSheet = (item: NewsItemData) =>
    setState({ ...current, open: true, story: item });

  const sheet: NewsActionsSheetProps = {
    open: current.open && Boolean(story),
    onOpenChange: (open: boolean) => {
      // Functional: the sheet closes in the same click as Not interested,
      // and must not undo the story it just hid.
      if (!open) setState((prev) => ({ ...prev, open: false }));
    },
    headline: story?.headline ?? "",
    meta: story ? `${story.tag.name} · ${story.time}` : "",
    image: story?.image,
    cover: { tag: story?.tag ?? { name: "" }, ...story?.cover },
    teamName:
      story?.tag.teamId && story.tag.teamId !== teamId
        ? story.tag.name
        : undefined,
    onGoToTeam: () => {
      if (story?.tag.teamId)
        void navigate({ to: `/teams/${story.tag.teamId}` });
    },
    onShare: () => {
      if (story) share(story.headline, `/news/${story.id}`);
    },
    onNotInterested: () => {
      if (!story) return;
      const id = story.id;
      setHidden(id, true);
      toast("Got it. You'll see fewer stories like this.", {
        action: { label: "Undo", onClick: () => setHidden(id, false) },
      });
    },
  };

  return {
    /** Props for a <NewsCard /> or <NewsRow />: the story plus ⋯ and long press. */
    itemProps: (item: NewsItemData): NewsItemProps => ({
      ...item,
      longPress: longPressHandlers(() => openSheet(item)),
      onMore: () => openSheet(item),
    }),
    isHidden: (id: string) => current.hidden.includes(id),
    /** Props for <NewsActionsSheet />. */
    sheet,
  };
}
