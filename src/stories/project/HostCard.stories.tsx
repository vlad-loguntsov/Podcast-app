import type { Meta, StoryObj } from "@storybook/react-vite";
import { HostCard } from "@/shared/ui/HostCard";
import { hosts, toHostCard } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const hostCards = hosts.slice(0, 3).map(toHostCard);

const meta = {
  title: "Project/HostCard",
  component: HostCard,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof HostCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LargeRow: Story = {
  args: hostCards[0],
  render: () => (
    <div className="grid grid-cols-3 gap-2.5">
      {hostCards.map((host) => (
        <HostCard key={host.id} {...host} size="large" />
      ))}
    </div>
  ),
};
export const CompactRow: Story = {
  args: hostCards[0],
  render: () => (
    <div className="flex gap-3">
      {hostCards.map((host) => (
        <HostCard key={host.id} {...host} size="compact" />
      ))}
    </div>
  ),
};
