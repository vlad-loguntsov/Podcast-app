import { useState } from "react";
import { showById } from "@/flows/_mocks/catalog";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { FollowButton } from "@/shared/ui/FollowButton";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { withPhoneFrame } from "./storyFrame";

function Demo({ variant }: { variant: "full" | "icon" | "pill" }) {
  const [following, setFollowing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const follow = () => {
    setFollowing(true);
    toast("Followed");
  };
  const askToUnfollow = () => setConfirming(true);
  const unfollow = () => {
    setFollowing(false);
    setConfirming(false);
  };
  return (
    <>
      <FollowButton
        variant={variant}
        following={following}
        name="Hawks Daily"
        onFollow={follow}
        onUnfollowRequest={askToUnfollow}
      />
      <UnfollowSheet
        open={confirming}
        onOpenChange={setConfirming}
        name="Hawks Daily"
        kind="show"
        artwork={showById("hawks-daily")?.cover}
        onUnfollow={unfollow}
      />
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}

const meta = {
  title: "Project/FollowButton",
  component: FollowButton,
  decorators: [withPhoneFrame],
  args: { name: "Hawks Daily" },
} satisfies Meta<typeof FollowButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: { variant: "full", following: false } };
export const FullFollowing: Story = {
  args: { variant: "full", following: true },
};
export const Icon: Story = { args: { variant: "icon", following: false } };
export const IconFollowing: Story = {
  args: { variant: "icon", following: true },
};
export const Pill: Story = { args: { variant: "pill", following: false } };
export const PillFollowing: Story = {
  args: { variant: "pill", following: true },
};
export const Interactive: Story = {
  args: { variant: "full", following: false },
  render: () => <Demo variant="full" />,
};
