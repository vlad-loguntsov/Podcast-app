// Live previews come from the stories each component already has, so a new
// component brings its own preview. Flow components have no stories; the ones
// that need only a few props are in componentsFlowPreviews.ts.
import { createElement, type ComponentType, type ReactElement } from "react";
import { composeStories } from "@storybook/react-vite";
import type { ComponentEntry } from "./componentsAnalysis";
import { flowPreviews } from "./componentsFlowPreviews";
import type { ComponentSamples } from "./componentsSamples";
import { withAppFrame, withPhoneFrame } from "./storyFrame";

type ProjectModule = {
  default: { decorators?: unknown[] };
  /** Storybook keeps the order the stories were written in. */
  __namedExportsOrder?: string[];
};
type KitModule = {
  Dark?: { render?: () => ReactElement<{ children?: ReactElement }> };
};

const projectStories = import.meta.glob<ProjectModule>(
  ["./*.stories.tsx", "!./Components.stories.tsx"],
  { eager: true },
);
const kitStories = import.meta.glob<KitModule>(
  "../components/Components/*.stories.tsx",
  { eager: true },
);

export type ComponentPreview =
  | { kind: "inline"; element: ReactElement }
  /** Opens over the page or fills the screen: shown in a frame of its own. */
  | { kind: "frame"; src: string }
  | { kind: "none" };

const inline = (element?: ReactElement): ComponentPreview =>
  element ? { kind: "inline", element } : { kind: "none" };

// The catalog page already gives the theme and the router.
const FRAMES: unknown[] = [withPhoneFrame, withAppFrame];

function projectPreview(
  module: ProjectModule,
  fullScreen: boolean,
): ComponentPreview {
  const stories = composeStories({
    ...module,
    default: {
      ...module.default,
      decorators: module.default.decorators?.filter(
        (decorator) => !FRAMES.includes(decorator),
      ),
    },
  } as never) as Record<string, ComponentType & { id: string }>;
  const first = module.__namedExportsOrder?.[0] ?? Object.keys(stories)[0];
  const Story = stories[first];
  return fullScreen
    ? { kind: "frame", src: `iframe.html?id=${Story.id}&viewMode=story` }
    : inline(createElement(Story));
}

export function previewOf(
  entry: ComponentEntry,
  samples: ComponentSamples,
): ComponentPreview {
  if (entry.area === "kit")
    // The examples alone, without the story's page frame and title.
    return inline(
      kitStories[
        `../components/Components/${entry.name}.stories.tsx`
      ]?.Dark?.render?.().props.children,
    );
  const module = projectStories[`./${entry.name}.stories.tsx`];
  return module
    ? projectPreview(module, entry.fullScreen)
    : inline(flowPreviews(samples)[entry.name]);
}
