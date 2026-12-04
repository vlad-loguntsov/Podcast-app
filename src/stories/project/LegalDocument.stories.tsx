import type { Meta, StoryObj } from "@storybook/react-vite";
import { LegalDocument } from "@/shared/ui/LegalDocument";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/LegalDocument",
  component: LegalDocument,
  decorators: [withPhoneFrame],
  args: {
    updated: "Last updated Nov 12, 2026",
    intro:
      "These terms explain how you can use the app and what we promise in return.",
    sections: [
      {
        heading: "1. Your account",
        paragraphs: [
          "You need an account to follow teams and shows, keep a queue and build a streak.",
        ],
      },
      {
        heading: "2. What you can do",
        paragraphs: ["You may stream episodes for your own personal use."],
        bullets: [
          "Listen on any device where you are signed in.",
          "Share links to episodes with friends.",
        ],
      },
    ],
    onRetry: () => console.log("retry"),
  },
} satisfies Meta<typeof LegalDocument>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutDate: Story = { args: { updated: undefined } };
export const Loading: Story = { args: { status: "loading" } };
export const Error: Story = { args: { status: "error" } };
