// The judgement the source can't give: a few labels it can't decide, and the
// closest kit component for what we draw by hand. Checked against the kit on
// 2026-12-04. A note shows only while its component is labelled Own, so it
// disappears by itself once the component moves to the kit.
import type {
  ComponentLabel,
  LabelOverride,
  OwnSignal,
} from "./componentsAnalysis";

export const labelOrder: ComponentLabel[] = [
  "kit",
  "custom-kit",
  "built",
  "text",
  "own",
];

export const labelNotes: Record<
  ComponentLabel,
  { title: string; meaning: string }
> = {
  kit: {
    title: "Kit",
    meaning: "From shadcn. Its look changes through the theme only.",
  },
  "custom-kit": {
    title: "Kit, customised",
    meaning: "From shadcn, with our own variants or changed styles.",
  },
  built: {
    title: "Built from kit",
    meaning: "Ours, assembled from kit components.",
  },
  text: {
    title: "Text and layout",
    meaning: "Ours, with nothing inside but text styles.",
  },
  own: {
    title: "Own",
    meaning: "Ours, with a part drawn or behaving by hand.",
  },
};

export const labelOverrides: Record<
  string,
  (LabelOverride & { reason: string }) | undefined
> = {
  PlayerTitle: {
    label: "built",
    reason:
      "Only the show name is a plain text link. The rest is from the kit.",
  },
  OnboardingLeaguesPanel: {
    label: "own",
    signal: "overlay",
    reason: "Slides its own panel over the deck.",
  },
  NewsCover: {
    label: "own",
    signal: "drawing",
    reason:
      "The generated cover is drawn by hand. Only the crest is from the kit.",
  },
};

/** Why a component counts as Own, and the closest kit component. */
export const signalNotes: Record<
  OwnSignal,
  { reason: string; closest: string }
> = {
  control: {
    reason: "Builds its own control.",
    closest: "Select, DropdownMenu or ToggleGroup, with the look as a variant.",
  },
  gesture: {
    reason: "Handles its own drag or swipe.",
    closest: "Nothing close in the kit.",
  },
  overlay: {
    reason: "Opens its own layer and closes it by hand.",
    closest: "Popover, Dialog or Drawer, which handle closing and focus.",
  },
  media: {
    reason: "Runs its own video playback.",
    closest: "Nothing close in the kit: it has no video player.",
  },
  disclosure: {
    reason: "Opens and closes its own text.",
    closest: "Collapsible, as ShowHero uses it.",
  },
  rail: {
    reason: "Scrolls sideways with its own snapping.",
    closest: "Carousel, through the shared Rail.",
  },
  card: {
    reason: "The card and its tap area are drawn by hand.",
    closest: "Card, variant pressable.",
  },
  row: {
    reason: "The row and its tap area are drawn by hand.",
    closest: "Item, variant row, feed or tile.",
  },
  link: {
    reason: "The tap area is a plain link with its own press state.",
    closest: "Button, variant plain with asChild, as TabBar uses it.",
  },
  drawing: {
    reason: "Drawn by hand.",
    closest: "Nothing close in the kit.",
  },
  wrapper: {
    reason: "Only passes data to another Own component.",
    closest: "See the component inside it.",
  },
};

/** Where the general note above is not precise enough. */
export const closestNotes: Record<string, string | undefined> = {
  Deck: "Carousel. It moves in a straight line, so the arc, the tilt and the flick would still be ours.",
  DeckControls:
    "Button, already used for every control. The round-to-pill change is its size transport-play.",
  HeroBackground: "Nothing close in the kit.",
  ProgressiveBlur: "Nothing close in the kit.",
  MiniPlayer:
    "Card, already used. Slider could do the seeking, but it jumps to the finger and stops the page from scrolling, so it can't cover a card that also opens the player.",
  LaunchStage: "Nothing close in the kit: it has no launch animation.",
  PlayerVideo: "Nothing close in the kit: it has no video player.",
  OnboardingLeaguesPanel:
    "Drawer. Tried without the scrim: Skip and Continue stop taking taps, and Tab can't leave the panel.",
};
