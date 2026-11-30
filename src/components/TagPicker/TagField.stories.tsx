import type { Meta, StoryObj } from "@storybook/react";
import { TagField } from "./TagField";

const meta = {
  title: "Components/TagField",
  component: TagField,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=23899-1424",
    },
  },
  tags: ["autodocs"],
  args: { tags: [], "aria-label": "Tags", className: "w-80" },
} satisfies Meta<typeof TagField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No tags yet: the placeholder shows. The whole area is the button. */
export const Empty: Story = {};

/** Tags wrap onto new lines when they overflow. A tag shows an emoji only if its name started with one. */
export const WithTags: Story = {
  args: {
    tags: [
      { value: "whale", label: "Whale", emoji: "🐳", colour: "blue" },
      { value: "top", label: "Top spender", emoji: "💎", colour: "purple" },
      { value: "owl", label: "Night owl" },
      { value: "tipper", label: "Big tipper", emoji: "💰", colour: "amber" },
      { value: "new", label: "New", colour: "green" },
    ],
  },
};
