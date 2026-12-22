import type { Meta, StoryObj } from "@storybook/react";
import { PixelLoader } from "./PixelLoader";

const meta = {
  title: "Components/PixelLoader",
  component: PixelLoader,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
    chromatic: { pauseAnimationAtEnd: true },
  },
  tags: ["autodocs"],
  args: { label: "Uploading media" },
  decorators: [
    (Story) => (
      <div className="relative h-32.5 w-25 overflow-hidden rounded-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PixelLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Uploading: Story = {
  args: { label: "Uploading media", value: 40 },
};

export const Processing: Story = {
  args: { label: "Your content is being processed" },
};
