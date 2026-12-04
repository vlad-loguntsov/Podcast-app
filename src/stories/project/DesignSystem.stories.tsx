import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Caption } from "@/shared/ui/Caption";
import { MetaTime } from "@/shared/ui/MetaTime";
import { Monogram } from "@/shared/ui/Monogram";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import { withPhoneFrame } from "./storyFrame";

// The project's design-system layer on top of the shadcn theme (T-046):
// theme text tokens, emphasis tones, glass, press states and the project
// variants of Button, Toggle and Badge. Theme Showcase is a shipped pack file,
// so the project's own tokens and recipes are shown here.

const meta = {
  title: "Project/Design system",
  decorators: [withPhoneFrame],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** D8 and D25: the four named text styles and the emphasis tones. */
export const TextStyles: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <RowTitle tone="focus">RowTitle, focus: What the trade means</RowTitle>
      <RowTitle>RowTitle, content: What the trade means</RowTitle>
      <RowTitle tone="utility">RowTitle, utility: Earlier</RowTitle>
      <Text as="div" variant="small" className="flex gap-2 tone-meta">
        <span>Hawks Daily · meta line</span>
        <MetaTime className="ml-auto">24 min</MetaTime>
      </Text>
      <div className="tone-utility">
        <Caption>Caption: Hawks</Caption>
      </div>
      <div className="grid size-12 place-items-center rounded-full bg-fill-soft tone-focus">
        <Monogram>JD</Monogram>
      </div>
    </div>
  ),
};

/** D28: glass over imagery, dark glass for text over video or photos. */
export const Glass: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-chart-3 p-4">
      <Button variant="glass">Glass button</Button>
      <Badge variant="glass">Glass badge</Badge>
      <Badge variant="glass-dark">24 min</Badge>
      <div className="glass-dark rounded-xl p-3">
        <RowTitle tone="focus">glass-dark panel</RowTitle>
      </div>
    </div>
  ),
};

/** D7: press-control (90%), press-card (97.5%), press-row (highlight). */
export const Press: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="soft">Soft</Button>
        <Button variant="plain">Plain</Button>
        <Button>Default</Button>
      </div>
      <Button size="cta">Continue (cta, card press)</Button>
      <div className="press-card rounded-xl bg-fill-soft p-4 transition-transform">
        <RowTitle>Card: press and hold</RowTitle>
      </div>
      <div className="press-row flex h-12 items-center">
        <RowTitle>Row: press and hold</RowTitle>
      </div>
    </div>
  ),
};

/** D27: one chip everywhere, and the segmented choice. */
export const Chips: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ToggleGroup type="single" variant="chip" defaultValue="all">
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="teams">Teams</ToggleGroupItem>
        <ToggleGroupItem value="shows">Shows</ToggleGroupItem>
      </ToggleGroup>
      <div className="flex gap-2">
        <Toggle variant="chip" defaultPressed>
          Trade rumors
        </Toggle>
        <Toggle variant="chip">Game recap</Toggle>
      </div>
      <ToggleGroup
        type="single"
        variant="segment"
        spacing={0}
        defaultValue="balanced"
      >
        <ToggleGroupItem value="news">More news</ToggleGroupItem>
        <ToggleGroupItem value="balanced">Balanced</ToggleGroupItem>
        <ToggleGroupItem value="deep">Deep dives</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
};

/** T-047: the hairline, the one outline on imagery (crests, covers, deck cards). */
export const Hairline: Story = {
  render: () => (
    <div className="flex items-center gap-4 rounded-xl bg-chart-2 p-4">
      <div className="size-16 rounded-full bg-background ring-1 ring-hairline" />
      <div className="size-16 rounded-sm bg-background ring-1 ring-hairline" />
      <div className="h-16 w-12 rounded-xl glass-dark ring-1 ring-hairline ring-inset" />
    </div>
  ),
};

/** T-047: shadows on imagery and floating controls. */
export const Shadows: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 p-4">
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-cover">
        <Text variant="small">shadow-cover: cover art</Text>
      </div>
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-thumb">
        <Text variant="small">shadow-thumb: small art</Text>
      </div>
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-float">
        <Text variant="small">shadow-float: floating control</Text>
      </div>
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-chrome">
        <Text variant="small">shadow-chrome: mini-player</Text>
      </div>
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-push">
        <Text variant="small">shadow-push: page edge</Text>
      </div>
      <div className="grid h-20 place-items-center rounded-xl bg-card shadow-panel">
        <Text variant="small">shadow-panel: rising panel</Text>
      </div>
    </div>
  ),
};

/** T-047: safe areas and the tab bar row (insets are 0px on a desktop). */
export const SafeAreas: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <div className="flex items-end gap-3">
        <div className="h-(--safe-top) min-h-1 w-16 bg-chart-3" />
        <Text variant="small">--safe-top: status bar (+28px installed)</Text>
      </div>
      <div className="flex items-end gap-3">
        <div className="h-(--tabbar-h) w-16 bg-chart-4" />
        <Text variant="small">--tabbar-h: the 52px tab bar row</Text>
      </div>
      <div className="flex items-end gap-3">
        <div className="h-(--safe-bottom) w-16 bg-chart-5" />
        <Text variant="small">
          --safe-bottom: home indicator minus 14px, at least 8px
        </Text>
      </div>
    </div>
  ),
};

/** T-047: the edge fade (one eased curve for every fade) and the destructive tint. */
export const EdgeFadeAndTints: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="relative h-32 overflow-hidden rounded-xl bg-chart-1">
        <div className="absolute inset-x-0 top-0 h-16 edge-fade" />
        <div className="absolute inset-x-0 bottom-0 h-16 edge-fade edge-fade-b" />
      </div>
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 rounded-xl bg-destructive-soft" />
        <Text variant="small">
          bg-destructive-soft: destructive icon tiles and form errors
        </Text>
      </div>
    </div>
  ),
};
