import type { Meta, StoryObj } from "@storybook/react-vite";
import { browsePage } from "@/flows/_mocks/browse";
import {
  episodeById,
  newsById,
  showById,
  teamById,
  toEpisodeRow,
  toNewsItem,
  toTeamTag,
} from "@/flows/_mocks/catalog";
import { ComponentsCatalog } from "./ComponentsCatalog";
import { withAppFrame } from "./storyFrame";

const hawks = teamById("hawks")!;

const meta = {
  title: "Project/Components",
  component: ComponentsCatalog,
  decorators: [withAppFrame],
  parameters: { layout: "fullscreen", controls: { disable: true } },
  args: {
    samples: {
      browse: browsePage("default"),
      team: hawks,
      teams: ["hawks", "bears", "ravens"].flatMap((id) => teamById(id) ?? []),
      teamTag: toTeamTag(hawks),
      show: showById("hawks-daily")!,
      episode: toEpisodeRow(episodeById("e01")!),
      news: ["n01", "n03", "n05"].map((id) => toNewsItem(newsById(id)!)),
    },
  },
} satisfies Meta<typeof ComponentsCatalog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Every component, marked as coming from the kit or not. */
export const All: Story = {};
