import type { Meta, StoryObj } from "@storybook/react-vite";
import { CatalogFrame, Scenario } from "../CatalogFrame";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function Examples() {
  return (
    <>
      <Scenario label="Pressed and unpressed">
        <Toggle defaultPressed aria-label="Bold text">
          B
        </Toggle>
        <Toggle aria-label="Italic text">I</Toggle>
      </Scenario>
      <Scenario label="Sizes outline and disabled">
        <Toggle size="sm" variant="outline">
          Small
        </Toggle>
        <Toggle size="lg" variant="outline">
          Large
        </Toggle>
        <Toggle disabled>Locked</Toggle>
      </Scenario>
      <Scenario label="Project chip (D27): one height, inverted when on">
        <Toggle variant="chip" defaultPressed>
          All
        </Toggle>
        <Toggle variant="chip">Teams</Toggle>
        <Toggle variant="chip">Shows</Toggle>
      </Scenario>
      <Scenario label="Project card (T-047): onboarding league picks">
        <div className="grid w-full grid-cols-2 gap-2.5">
          <Toggle variant="card" defaultPressed aria-label="Coastal Pro League">
            Football
          </Toggle>
          <Toggle variant="card" aria-label="Metro Hoops">
            Basketball
          </Toggle>
        </div>
      </Scenario>
      <Scenario label="Project segment: inside a soft track">
        <ToggleGroup
          type="single"
          spacing={0}
          defaultValue="balanced"
          className="w-72 rounded-full bg-fill-soft p-1"
        >
          <ToggleGroupItem variant="segment" value="news">
            More news
          </ToggleGroupItem>
          <ToggleGroupItem variant="segment" value="balanced">
            Balanced
          </ToggleGroupItem>
          <ToggleGroupItem variant="segment" value="deep">
            Deep dives
          </ToggleGroupItem>
        </ToggleGroup>
      </Scenario>
    </>
  );
}
const meta = {
  id: "catalog-shadcn-toggle",
  title: "Components/shadcn/Components/Toggle",
  parameters: { catalog: { component: "Toggle" } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = {
  render: () => (
    <CatalogFrame mode="light" name="Toggle">
      <Examples />
    </CatalogFrame>
  ),
};
export const Dark: Story = {
  render: () => (
    <CatalogFrame mode="dark" name="Toggle">
      <Examples />
    </CatalogFrame>
  ),
};
