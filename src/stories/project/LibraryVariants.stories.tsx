import {
  CheckIcon,
  GearIcon,
  MagnifyingGlassIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Caption } from "@/shared/ui/Caption";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Text } from "@/shared/ui/typography";
import { withPhoneFrame } from "./storyFrame";

// The looks that used to be set at call sites, now variants and sizes of the
// library components (T-048).

const meta = {
  title: "Project/Library variants",
  decorators: [withPhoneFrame],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Select `pill`: the current value stays where the button is (PD-14). */
export const SpeedPicker: Story = {
  render: () => (
    <div className="flex justify-end py-40">
      <Select defaultValue="1">
        <SelectTrigger variant="pill" aria-label="Playback speed">
          <SelectValue />
        </SelectTrigger>
        <SelectContent variant="pill">
          {["0.8", "1", "1.2", "1.5", "2"].map((speed) => (
            <SelectItem key={speed} variant="pill" value={speed}>
              {speed}×
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
};

/** Progress variants and sizes, and the Slider in the same colours. */
export const ProgressAndSlider: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <Text variant="small">default, muted (list rows)</Text>
      <Progress value={60} aria-label="Default" />
      <Progress value={60} variant="muted" size="sm" aria-label="Muted" />
      <Text variant="small">streak, strength</Text>
      <Progress value={60} variant="streak" size="lg" aria-label="Streak" />
      <div data-level="good" className="group/meter">
        <Progress value={75} variant="strength" aria-label="Strength" />
      </div>
      <Text variant="small">imagery, with the edge size on a card</Text>
      <div className="relative h-16 overflow-hidden rounded-xl bg-chart-3 p-4">
        <Progress value={60} variant="imagery" aria-label="Imagery" />
        <Progress
          value={60}
          variant="imagery"
          size="edge"
          aria-label="Edge"
          className="absolute inset-x-3 bottom-0 w-auto"
        />
      </div>
      <Text variant="small">steps (onboarding)</Text>
      <Progress
        value={2}
        max={5}
        variant="steps"
        size="lg"
        aria-label="Setup"
      />
      <Text variant="small">Slider</Text>
      <Slider defaultValue={[40]} aria-label="Seek" />
    </div>
  ),
};

/** Button `accent` and `float`; sizes `stack`, `card`, `cover`, `avatar-badge`, `overlay`, `person`. */
export const Buttons: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="accent"
          size="transport-play"
          aria-label="Play"
          className="[--play-accent:var(--chart-3)]"
        >
          <PlayIcon weight="fill" />
        </Button>
        <Button variant="float">Jump to current</Button>
        <Button variant="plain" size="stack">
          <GearIcon weight="fill" />
          <Caption>Settings</Caption>
        </Button>
        <Button variant="soft" size="cover" aria-label="Play episode">
          <PlayIcon weight="fill" />
        </Button>
        <Button variant="plain" size="person">
          <Avatar className="size-16">
            <AvatarFallback>MT</AvatarFallback>
          </Avatar>
          <Caption>Mateo Torres</Caption>
        </Button>
        <div className="relative">
          <Avatar variant="hairline" className="size-16">
            <AvatarFallback>HC</AvatarFallback>
          </Avatar>
          <Button
            size="avatar-badge"
            aria-label="Following"
            className="absolute -right-1 -bottom-1"
          >
            <CheckIcon weight="bold" />
          </Button>
        </div>
      </div>
      <Button variant="soft" size="card">
        Card: a block of content that is one button
      </Button>
      <div className="relative rounded-xl bg-fill-soft p-4">
        <Button variant="plain" size="overlay" aria-label="Open" />
        <RowTitle>Overlay: the whole card is the button</RowTitle>
      </div>
    </div>
  ),
};

/** Avatar variants: raised, glass, sheet, story, pick. */
export const Avatars: Story = {
  render: () => (
    <div className="flex items-center gap-4 rounded-xl bg-chart-2 p-4">
      <Avatar variant="raised" className="size-12">
        <AvatarFallback>R</AvatarFallback>
      </Avatar>
      <Avatar variant="glass" className="size-12">
        <AvatarFallback>G</AvatarFallback>
      </Avatar>
      <Avatar variant="sheet" className="size-12">
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
      <Avatar variant="story" className="size-12">
        <AvatarFallback>St</AvatarFallback>
      </Avatar>
      <Button variant="plain" size="stack" aria-pressed aria-label="Picked">
        <Avatar variant="pick" className="size-12">
          <AvatarFallback>P</AvatarFallback>
        </Avatar>
      </Button>
    </div>
  ),
};

/** The soft card: ItemGroup, Accordion and Empty share the `card` variant. */
export const Cards: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      <ItemGroup variant="card">
        {["Preferences", "Notifications"].map((label) => (
          <Item key={label} variant="cell" role="listitem">
            <ItemMedia variant="tile">
              <GearIcon weight="fill" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{label}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
      <Accordion type="single" collapsible variant="card">
        <AccordionItem value="one">
          <AccordionTrigger>How do I follow a team?</AccordionTrigger>
          <AccordionContent>Open the team and tap Follow.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Empty variant="card">
        <EmptyHeader>
          <EmptyMedia variant="circle">
            <MagnifyingGlassIcon weight="bold" />
          </EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another team or city.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  ),
};

/** Skeleton default and `solid` (over imagery); Checkbox `lg`. */
export const SkeletonAndCheckbox: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="aspect-video w-full rounded-xl" />
      <Skeleton variant="solid" className="size-16 rounded-full" />
      <Checkbox size="lg" defaultChecked aria-label="Agree" />
    </div>
  ),
};
