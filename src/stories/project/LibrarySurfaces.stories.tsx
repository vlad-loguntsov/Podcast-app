import { PlayIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Caption } from "@/shared/ui/Caption";
import { RowTitle } from "@/shared/ui/RowTitle";
import { withPhoneFrame } from "./storyFrame";

// The library variants our own cards and rows moved onto (T-050).

const meta = {
  title: "Project/Library cards and rows",
  decorators: [withPhoneFrame],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Card `pressable`: press one. `panel` looks the same and has no press. */
export const PressableCards: Story = {
  render: () => (
    <div className="flex flex-col gap-3 rounded-xl bg-chart-3 p-4">
      {(
        ["soft", "glass", "glass-dark", "float", "artwork", "none"] as const
      ).map((fill) => (
        <Card key={fill} variant="pressable" fill={fill} className="p-3.5">
          <Button variant="plain" size="overlay" aria-label={fill} />
          <RowTitle>{fill}</RowTitle>
        </Card>
      ))}
      <Card variant="panel" fill="glass-dark" className="p-3.5">
        <RowTitle>panel</RowTitle>
      </Card>
    </div>
  ),
};

/** Item `feed` (episode and news rows) and `queue` (current, next, played). */
export const Rows: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <div>
        {["Feed row", "The last one has no divider"].map((label) => (
          <Item key={label} variant="feed">
            <ItemMedia variant="tile" className="size-10">
              <PlayIcon weight="fill" />
            </ItemMedia>
            <ItemContent>
              <RowTitle>{label}</RowTitle>
            </ItemContent>
            <ItemActions>
              <Caption>12 min</Caption>
            </ItemActions>
          </Item>
        ))}
      </div>
      <div>
        {["current", "upcoming", "history"].map((kind) => (
          <Item key={kind} variant="queue" data-kind={kind}>
            <RowTitle>{kind}</RowTitle>
          </Item>
        ))}
      </div>
    </div>
  ),
};

/** ToggleGroup `glass-dark`: the speeds over full-screen video. */
export const OverVideo: Story = {
  render: () => (
    <div className="rounded-xl bg-chart-5 p-4">
      <ToggleGroup
        type="single"
        variant="glass-dark"
        defaultValue="1"
        aria-label="Playback speed"
      >
        {["0.8", "1", "1.2", "1.5", "2"].map((speed) => (
          <ToggleGroupItem key={speed} value={speed}>
            {speed}×
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  ),
};
