import type { Meta, StoryObj } from "@storybook/react-vite";
import { CatalogFrame, Scenario } from "../CatalogFrame";
import { Button } from "@/components/ui/button";
import { PlusIcon, Loader2Icon } from "lucide-react";

function Examples() {
  return (
    <>
      <Scenario label="Variants">
        <div className="flex flex-wrap gap-2">
          <Button>Approve request</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="outline">Preview</Button>
          <Button variant="ghost">More</Button>
          <Button variant="link">Read policy</Button>
          <Button variant="destructive">Delete</Button>
        </div>
      </Scenario>
      <Scenario label="Sizes disabled icon and loading">
        <div className="flex items-center gap-2">
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Unavailable</Button>
          <Button size="icon" aria-label="New request">
            <PlusIcon />
          </Button>
          <Button disabled>
            <Loader2Icon className="animate-spin" />
            Saving
          </Button>
        </div>
      </Scenario>
      <Scenario label="Project variants (D7, D28): glass, soft, plain">
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-chart-2 p-3">
          <Button variant="glass">Glass</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="plain">Plain</Button>
          <Button variant="glass" size="icon" aria-label="Add">
            <PlusIcon />
          </Button>
        </div>
      </Scenario>
      <Scenario label="Project size bar (D11, T-047): top bar Back and ⋯, glass and plain">
        <div className="flex items-center gap-2 rounded-xl bg-chart-3 p-3">
          <Button variant="glass" size="bar" aria-label="Back">
            <PlusIcon />
          </Button>
          <Button variant="plain" size="bar" aria-label="More">
            <PlusIcon />
          </Button>
        </div>
      </Scenario>
      <Scenario label="Project sizes: cta (48px primary) and play (episode page's Play pill)">
        <div className="flex w-full flex-col gap-2">
          <Button size="cta">Continue</Button>
          <Button size="cta" variant="secondary">
            Got it
          </Button>
          <Button size="play" className="h-12 px-6">
            <PlusIcon />
            Play wave
          </Button>
        </div>
      </Scenario>
      <Scenario label="Project playback row (T-051): transport, transport-quiet, subtle; sizes transport, transport-sm, transport-play">
        <div className="flex flex-wrap items-center gap-3 [--deck-accent:var(--chart-3)] [--play-accent:var(--chart-3)]">
          <Button variant="transport" size="transport" aria-label="Main">
            <PlusIcon />
          </Button>
          <Button
            variant="transport"
            size="transport"
            aria-label="Main, disabled"
            disabled
          >
            <PlusIcon />
          </Button>
          <Button
            variant="transport-quiet"
            size="transport-sm"
            aria-label="Quiet"
          >
            <PlusIcon />
          </Button>
          <Button variant="subtle" size="transport-sm" aria-label="Subtle">
            <PlusIcon />
          </Button>
          <Button variant="accent" size="transport-play" aria-label="Accent">
            <PlusIcon />
          </Button>
          <Button
            variant="accent-glow"
            size="transport-play"
            aria-label="Accent with glow"
          >
            <PlusIcon />
          </Button>
        </div>
      </Scenario>
    </>
  );
}
const meta = {
  id: "catalog-shadcn-button",
  title: "Components/shadcn/Components/Button",
  parameters: { catalog: { component: "Button" } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = {
  render: () => (
    <CatalogFrame mode="light" name="Button">
      <Examples />
    </CatalogFrame>
  ),
};
export const Dark: Story = {
  render: () => (
    <CatalogFrame mode="dark" name="Button">
      <Examples />
    </CatalogFrame>
  ),
};
