import { FirstAidIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { NewsActionsSheet } from "@/shared/ui/NewsActionsSheet";
import { NewsCard } from "@/shared/ui/NewsCard";
import type { NewsItemData } from "@/shared/ui/NewsCard.types";
import { NewsRow } from "@/shared/ui/NewsRow";
import { longPressHandlers } from "@/shared/ui/longPress";
import { newsById, toNewsItem } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const photoStory = toNewsItem(newsById("n01")!);
const generatedStory: NewsItemData = {
  ...toNewsItem(newsById("n02")!),
  image: undefined,
  cover: { tone: 4, icon: FirstAidIcon },
};

function Demo({ start }: { start: NewsItemData }) {
  const [story, setStory] = useState<NewsItemData>(start);
  const [open, setOpen] = useState(true);
  const [hidden, setHidden] = useState(false);
  const openFor = (item: NewsItemData) => () => {
    setStory(item);
    setOpen(true);
  };
  const openPhoto = openFor(photoStory);
  const openGenerated = openFor(generatedStory);
  const photoPress = longPressHandlers(openPhoto);
  const generatedPress = longPressHandlers(openGenerated);
  const goToTeam = () => console.log(`navigate to /teams/${story.tag.teamId}`);
  const share = () => toast("Link copied");
  const notInterested = () => {
    setHidden(true);
    toast("Got it. You'll see fewer stories like this.", {
      action: { label: "Undo", onClick: () => setHidden(false) },
    });
  };
  return (
    <>
      <div className="flex flex-col gap-3">
        {!hidden && (
          <NewsCard {...photoStory} longPress={photoPress} onMore={openPhoto} />
        )}
        <NewsCard
          {...generatedStory}
          longPress={generatedPress}
          onMore={openGenerated}
        />
        <NewsRow
          {...generatedStory}
          longPress={generatedPress}
          onMore={openGenerated}
        />
      </div>
      <NewsActionsSheet
        open={open}
        onOpenChange={setOpen}
        headline={story.headline}
        meta={`${story.tag.name} · ${story.time}`}
        image={story.image}
        cover={{ tag: story.tag, ...story.cover }}
        teamName={story.tag.teamId ? story.tag.name : undefined}
        onGoToTeam={goToTeam}
        onShare={share}
        onNotInterested={notInterested}
      />
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}

const meta = {
  title: "Project/NewsActionsSheet",
  component: NewsActionsSheet,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof NewsActionsSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

const args = {
  open: true,
  onOpenChange: () => {},
  headline: photoStory.headline,
  meta: `${photoStory.tag.name} · ${photoStory.time}`,
  cover: { tag: photoStory.tag },
  onShare: () => {},
  onNotInterested: () => {},
};

/** A story with a photo: the photo is the header picture. ⋯ or a long press on any card reopens it. */
export const WithPhoto: Story = {
  args,
  render: () => <Demo start={photoStory} />,
};

/** A story without a photo: the header shows the small generated cover (wash and crest). */
export const GeneratedCover: Story = {
  args,
  render: () => <Demo start={generatedStory} />,
};
