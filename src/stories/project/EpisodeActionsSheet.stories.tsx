import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { longPressHandlers } from "@/shared/ui/longPress";
import { episodeById, toEpisodeRow } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const episodeRow = (id: string) => toEpisodeRow(episodeById(id)!);

const row = episodeRow("e01");

function Demo() {
  const [open, setOpen] = useState(true);
  const [playing, setPlaying] = useState(true);
  const openSheet = () => setOpen(true);
  // The playing row shows Pause; a long press opens the sheet like ⋯.
  const togglePlaying = () => setPlaying((value) => !value);
  const longPress = longPressHandlers(openSheet);
  const play = () => toast("Playing");
  const playNext = () => toast("Playing next");
  const addToQueue = () => toast("Added to queue");
  const removeFromQueue = () =>
    toast("Removed from queue", {
      action: { label: "Undo", onClick: openSheet },
    });
  const removeFromContinue = () =>
    toast("Removed from Continue listening", {
      action: { label: "Undo", onClick: openSheet },
    });
  const share = () => toast("Link copied");
  const goToShow = () => console.log("navigate to /shows/hawks-daily");
  return (
    <>
      <EpisodeRow
        {...row}
        playing={playing}
        longPress={longPress}
        onPlay={togglePlaying}
        onMore={openSheet}
      />
      <EpisodeActionsSheet
        open={open}
        onOpenChange={setOpen}
        episodeTitle={row.title}
        showName={row.showName}
        started={(row.progress ?? 0) > 0}
        queued
        onPlay={play}
        onPlayNext={playNext}
        onAddToQueue={addToQueue}
        onRemoveFromQueue={removeFromQueue}
        onGoToShow={goToShow}
        onShare={share}
        onRemoveFromContinue={removeFromContinue}
      />
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}

const meta = {
  title: "Project/EpisodeActionsSheet",
  component: EpisodeActionsSheet,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof EpisodeActionsSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A started episode in the queue: Resume, Remove from queue and Remove from Continue listening all show. */
export const Open: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    episodeTitle: row.title,
    showName: row.showName,
  },
  render: () => <Demo />,
};
