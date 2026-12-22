import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { DateRangePanel, type DateRangeValue } from "./DateRangePanel";

const PRESETS = [
  { id: "all", label: "All time" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

const meta = {
  title: "Components/DateRangePanel",
  component: DateRangePanel,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    "aria-label": "Date range",
    presets: PRESETS,
    customRangeLabel: "Custom range",
    value: { type: "preset", presetId: "all" },
    onValueChange: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState<DateRangeValue>(args.value);
    return <DateRangePanel {...args} value={value} onValueChange={setValue} />;
  },
} satisfies Meta<typeof DateRangePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PresetApplied: Story = {
  args: { value: { type: "preset", presetId: "30d" } },
};

export const CustomRangeApplied: Story = {
  args: {
    value: {
      type: "custom",
      range: { from: new Date(2026, 1, 9), to: new Date(2026, 1, 19) },
    },
  },
};
