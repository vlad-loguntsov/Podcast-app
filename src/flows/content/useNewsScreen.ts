import { ShareFatIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ContentMenuItem } from "./ContentTopBar.types";
import { useCompactHeader } from "./useCompactHeader";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import { useRetry } from "@/flows/_shell/useRetry";
import type { useNewsScreenData } from "./useNewsScreenData";

type NewsData = ReturnType<typeof useNewsScreenData>;

/** News reader behaviour: related episodes (the funnel to listening), ⋯ menu. */
export function useNewsScreen(data: NewsData) {
  useDarkFirst();
  const navigate = useNavigate();
  const onBack = useGoBack("/home");
  const onRetry = useRetry();
  const share = useShare();
  const compact = useCompactHeader(data.article.image ? 260 : 60);
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const actions = useEpisodeActions(
    data.related,
    playback.play,
    playback.isPlaying,
  );
  const { article } = data;

  const menu: ContentMenuItem[] = [
    ...(article.teamId
      ? [
          {
            label: `Go to ${article.teamName}`,
            icon: ArrowRightIcon,
            onSelect: () => void navigate({ to: `/teams/${article.teamId}` }),
          },
        ]
      : []),
    {
      label: "Share",
      icon: ShareFatIcon,
      onSelect: () => share(article.headline),
    },
  ];

  return {
    onBack,
    onRetry,
    compact,
    // The image is a card below the bar now, so the bar never floats over it.
    overImage: false,
    menu,
    related: data.related.map(actions.rowProps),
    episodeSheet: actions.sheet,
    mini: playback.mini,
  };
}
