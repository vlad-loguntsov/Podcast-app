import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShieldIcon, TrophyIcon } from "@phosphor-icons/react";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { showById, teamById } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const hawks = teamById("hawks")!;
const filmRoom = showById("hawks-film-room")!;

const meta = {
  title: "Project/EntityThumb",
  component: EntityThumb,
  decorators: [withPhoneFrame],
  args: { kind: "team", src: hawks.logo, monogram: "H", size: "md" },
} satisfies Meta<typeof EntityThumb>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Team: Story = {};
export const Show: Story = { args: { kind: "show", src: filmRoom.cover } };
/** No picture: the monogram on the one avatar fill (fill-soft). */
export const Monogram: Story = { args: { src: undefined, monogram: "HC" } };
/** A topic is an icon tile: 7px square in a row. */
export const Topic: Story = {
  args: { kind: "topic", src: undefined, icon: TrophyIcon, size: "sm" },
};

/** D10: the kind decides the shape, at every size. */
export const ShapesAndSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["tag", "chip", "xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <EntityThumb kind="team" src={hawks.logo} size={size} />
          <EntityThumb kind="show" src={filmRoom.cover} size={size} />
          <EntityThumb kind="host" monogram="MT" size={size} />
          <EntityThumb kind="topic" icon={TrophyIcon} size={size} />
        </div>
      ))}
    </div>
  ),
};

/** Over imagery: dark glass and the hairline (the news cover crest). */
export const OverImagery: Story = {
  render: () => (
    <div className="relative flex h-32 items-center gap-3 overflow-hidden rounded-xl bg-chart-3 p-4">
      <EntityThumb kind="team" src={hawks.logo} size="sm" surface="imagery" />
      <EntityThumb kind="team" icon={ShieldIcon} size="sm" surface="imagery" />
      <EntityThumb kind="team" icon={ShieldIcon} size="xs" surface="imagery" />
    </div>
  ),
};
