import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { toast } from "sonner";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { NewsCard } from "@/shared/ui/NewsCard";
import { NewsRow } from "@/shared/ui/NewsRow";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { StreakChip } from "@/shared/ui/StreakChip";
import {
  episodeById,
  newsById,
  nowPlaying,
  toEpisodeRow,
  toMiniPlayerEpisode,
  toNewsItem,
} from "@/flows/_mocks/catalog";
import { withAppFrame } from "./storyFrame";

const episodeRow = (id: string) => toEpisodeRow(episodeById(id)!);
const miniPlayerEpisode = toMiniPlayerEpisode(
  episodeById(nowPlaying.episodeId)!,
);
const newsItem = (id: string) => toNewsItem(newsById(id)!);

function Demo({ withMiniPlayer }: { withMiniPlayer: boolean }) {
  const [playing, setPlaying] = useState(true);
  const togglePlaying = () => setPlaying((value) => !value);
  const showToast = () => toast("Added to queue");
  return (
    <AppScreen
      tab="library"
      miniPlayer={
        withMiniPlayer ? (
          <MiniPlayer
            episode={miniPlayerEpisode}
            playing={playing}
            progress={35}
            onToggle={togglePlaying}
          />
        ) : undefined
      }
    >
      <ScreenHeader
        title="Library"
        sticky
        right={<StreakChip days={12} onClick={showToast} />}
      />
      <div className="flex flex-col gap-2 px-4">
        <SectionHeader title="Today" large />
        <NewsCard {...newsItem("n01")} />
        <EpisodeRow {...episodeRow("e01")} onMore={showToast} />
        <NewsRow {...newsItem("n02")} />
        <EpisodeRow {...episodeRow("e02")} onMore={showToast} />
        <EpisodeRow {...episodeRow("e03")} onMore={showToast} />
        <NewsCard {...newsItem("n03")} />
        <EpisodeRow {...episodeRow("e05")} onMore={showToast} />
        <EpisodeRow {...episodeRow("e07")} onMore={showToast} />
      </div>
    </AppScreen>
  );
}

const meta = {
  title: "Project/AppScreen",
  component: AppScreen,
  decorators: [withAppFrame],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithMiniPlayer: Story = {
  args: { children: null },
  render: () => <Demo withMiniPlayer />,
};
export const TabBarOnly: Story = {
  args: { children: null },
  render: () => <Demo withMiniPlayer={false} />,
};
