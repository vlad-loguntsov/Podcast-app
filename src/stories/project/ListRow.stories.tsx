import type { Meta, StoryObj } from "@storybook/react-vite";
import { XIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { FollowButton } from "@/shared/ui/FollowButton";
import { ListRow } from "@/shared/ui/ListRow";
import { showById, teamById } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const hawks = teamById("hawks")!;
const filmRoom = showById("hawks-film-room")!;

const meta = {
  title: "Project/ListRow",
  component: ListRow,
  decorators: [withPhoneFrame],
  args: {
    title: filmRoom.title,
    meta: "Show · Hawks",
    media: <EntityThumb kind="show" src={filmRoom.cover} />,
    target: (
      <Link to="/" aria-label={filmRoom.title} className="absolute inset-0" />
    ),
  },
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Search result: the whole row opens the page; press it for the highlight. */
export const Default: Story = {};

/** Tile page row: Follow at the right end does not light the row. */
export const WithFollow: Story = {
  args: {
    title: hawks.name,
    meta: "Coastal Pro League",
    media: <EntityThumb kind="team" src={hawks.logo} />,
    action: (
      <FollowButton
        variant="icon"
        following={false}
        name={hawks.name}
        onFollow={() => {}}
        onUnfollowRequest={() => {}}
      />
    ),
  },
};

/** Recent search: utility title, ✕ removes it. */
export const Recent: Story = {
  args: {
    title: "Mateo Torres",
    titleTone: "utility",
    meta: "Host · Hawks Daily",
    media: <EntityThumb kind="host" monogram="MT" />,
    action: (
      <Button variant="plain" size="icon" aria-label="Remove">
        <XIcon weight="bold" />
      </Button>
    ),
  },
};
