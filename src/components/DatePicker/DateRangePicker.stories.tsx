import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ChevronDownIcon } from "../Icons/ChevronDownIcon";
import { TableToolbarAction } from "../Table/Table";
import type { DateRangeValue } from "./DateRangePanel";
import { DateRangePicker } from "./DateRangePicker";

const PRESETS = [
  { id: "all", label: "All time" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

function triggerLabel(value: DateRangeValue) {
  if (value.type === "preset") {
    return value.presetId === "all"
      ? "Date"
      : (PRESETS.find((p) => p.id === value.presetId)?.label ?? "Date");
  }
  const { from, to } = value.range;
  if (from.getTime() === to.getTime()) return DAY_FORMAT.format(from);
  const sameMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
  return sameMonth
    ? `${from.getDate()}–${DAY_FORMAT.format(to)}`
    : `${DAY_FORMAT.format(from)} – ${DAY_FORMAT.format(to)}`;
}

const meta = {
  title: "Components/DateRangePicker",
  component: DateRangePicker,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    "aria-label": "Date range",
    presets: PRESETS,
    customRangeLabel: "Custom range",
    value: { type: "preset", presetId: "all" },
    onValueChange: () => {},
    children: <TableToolbarAction icon={<ChevronDownIcon />}>Date</TableToolbarAction>,
  },
  render: (args) => {
    const [value, setValue] = useState<DateRangeValue>(args.value);
    return (
      <div className="flex flex-col items-center gap-4">
        <DateRangePicker {...args} value={value} onValueChange={setValue}>
          <TableToolbarAction
            icon={<ChevronDownIcon />}
            active={!(value.type === "preset" && value.presetId === "all")}
          >
            {triggerLabel(value)}
          </TableToolbarAction>
        </DateRangePicker>
        <p className="typography-description-12px-regular text-content-secondary">
          Applied: {value.type === "preset" ? value.presetId : "custom"}
        </p>
      </div>
    );
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomRangeApplied: Story = {
  args: {
    value: {
      type: "custom",
      range: { from: new Date(2026, 1, 9), to: new Date(2026, 1, 19) },
    },
  },
};
