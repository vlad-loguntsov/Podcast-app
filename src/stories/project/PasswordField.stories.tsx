import type { Meta, StoryObj } from "@storybook/react-vite";
import { PasswordField } from "@/shared/ui/PasswordField";
import { getPasswordStrength } from "@/shared/ui/passwordStrength";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/PasswordField",
  component: PasswordField,
  decorators: [withPhoneFrame],
  args: {
    id: "password",
    label: "Password",
    value: "",
    visible: false,
    autoComplete: "current-password",
    onChange: (event) => console.log("change", event.target.value),
    onToggleVisible: () => console.log("toggle visibility"),
  },
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Sign in, current password: no meter. */
export const Plain: Story = { args: { value: "secret-pass" } };

export const Error: Story = {
  args: {
    value: "secret-pass",
    error: "That’s not your current password. Try again.",
  },
};

export const StrengthEmpty: Story = {
  args: {
    label: "New password",
    autoComplete: "new-password",
    strength: getPasswordStrength(""),
  },
};

export const StrengthFair: Story = {
  args: {
    label: "New password",
    autoComplete: "new-password",
    value: "Stadium",
    visible: true,
    strength: getPasswordStrength("Stadium"),
  },
};

export const StrengthStrong: Story = {
  args: {
    label: "New password",
    autoComplete: "new-password",
    value: "Stadium2026!",
    visible: true,
    strength: getPasswordStrength("Stadium2026!"),
  },
};
