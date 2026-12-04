import type { Meta, StoryObj } from "@storybook/react-vite";
import { CaretLeftIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { TopBarButton } from "@/shared/ui/TopBarButton";
import { teamById } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const hawks = teamById("hawks")!;

const meta = {
  title: "Project/TopBarButton",
  component: TopBarButton,
  decorators: [withPhoneFrame],
  args: { "aria-label": "Back", children: <CaretLeftIcon weight="bold" /> },
} satisfies Meta<typeof TopBarButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** On a bar or the page background: no fill. */
export const Plain: Story = {};

/** Over imagery (a hero, a video, a tile header): glass. */
export const Glass: Story = {
  args: { variant: "glass" },
  render: (args) => (
    <div className="relative h-40 overflow-hidden rounded-xl">
      <img
        src={hawks.background}
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="relative flex justify-between p-3">
        <TopBarButton {...args} />
        <TopBarButton variant="glass" aria-label="More options">
          <DotsThreeIcon weight="bold" />
        </TopBarButton>
      </div>
    </div>
  ),
};
