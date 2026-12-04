import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { Heading } from "@/shared/ui/typography";
import {
  episodeById,
  nowPlaying,
  toMiniPlayerEpisode,
} from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const artwork = toMiniPlayerEpisode(episodeById(nowPlaying.episodeId)!).artwork;

function Demo({ visible }: { visible: boolean }) {
  return (
    <div className="relative h-72 overflow-hidden rounded-xl">
      <img src={artwork} alt="" className="size-full object-cover" />
      <div className="absolute inset-x-0 top-0 isolate flex h-24 items-end px-4 pb-4">
        <ProgressiveBlur visible={visible} />
        <Heading level={2}>Top bar</Heading>
      </div>
    </div>
  );
}

const meta = {
  title: "Project/ProgressiveBlur (custom)",
  component: ProgressiveBlur,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof ProgressiveBlur>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OverImagery: Story = {
  args: { visible: true },
  render: (args) => <Demo visible={args.visible ?? true} />,
};
export const Hidden: Story = {
  args: { visible: false },
  render: (args) => <Demo visible={args.visible ?? true} />,
};
