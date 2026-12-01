import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import type { TagVariant } from "../Tag/Tag";
import type { TagPickerOption } from "./TagField";
import { TagPicker, type TagPickerProps } from "./TagPicker";

const OPTIONS: TagPickerOption[] = [
  { value: "whale", label: "Whale", emoji: "🐳", colour: "blue" },
  { value: "top", label: "Top spender", emoji: "💎", colour: "purple" },
  { value: "owl", label: "Night owl" },
  { value: "tipper", label: "Big tipper", emoji: "💰", colour: "amber" },
  { value: "new", label: "New", colour: "green" },
  { value: "inactive", label: "Inactive", colour: "red" },
];

const COLOURS: readonly TagVariant[] = [
  "gray",
  "blue",
  "teal",
  "green",
  "amber",
  "red",
  "pink",
  "purple",
];

function StatefulPicker({
  initial = [],
  ...props
}: Partial<TagPickerProps> & { initial?: string[] }) {
  const [options, setOptions] = React.useState(OPTIONS);
  const [value, setValue] = React.useState(initial);
  return (
    <div className="w-80">
      <TagPicker
        {...props}
        label="Tags"
        options={options}
        value={value}
        onValueChange={setValue}
        onCreate={({ label, emoji }) => {
          const option: TagPickerOption = {
            value: `${label}-${options.length}`,
            label,
            emoji,
            colour: COLOURS[options.length % COLOURS.length],
          };
          setOptions((current) => [...current, option]);
          setValue((current) => [...current, option.value]);
        }}
        onRename={(tagValue, { label, emoji }) =>
          setOptions((current) =>
            current.map((option) =>
              option.value === tagValue ? { ...option, label, emoji } : option,
            ),
          )
        }
        onColourChange={(tagValue, colour) =>
          setOptions((current) =>
            current.map((option) => (option.value === tagValue ? { ...option, colour } : option)),
          )
        }
        onDelete={(tagValue) =>
          setOptions((current) => current.filter((option) => option.value !== tagValue))
        }
        onReorder={(order) =>
          setOptions((current) =>
            order
              .map((v) => current.find((option) => option.value === v))
              .filter((option): option is TagPickerOption => option !== undefined),
          )
        }
      />
    </div>
  );
}

const meta = {
  title: "Components/TagPicker",
  component: TagPicker,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=23899-1424",
    },
  },
  tags: ["autodocs"],
  args: { label: "Tags", options: OPTIONS, value: [], onValueChange: () => {} },
  render: (args) => <StatefulPicker {...args} />,
} satisfies Meta<typeof TagPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The empty field. */
export const Default: Story = {};

/** With tags picked. */
export const WithTags: Story = {
  render: (args) => <StatefulPicker {...args} initial={["whale", "top"]} />,
};

/** Open on first render. */
export const Open: Story = {
  render: (args) => <StatefulPicker {...args} initial={["whale", "top"]} defaultOpen />,
};

/** The mobile sheet. */
export const Sheet: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: (args) => (
    <StatefulPicker {...args} initial={["whale", "top"]} variant="sheet" defaultOpen />
  ),
};

/** Editing tags from each row's ⋯ menu. */
export const Edit: Story = {
  render: (args) => <StatefulPicker {...args} initial={["whale"]} defaultOpen />,
};

/** Reordering tags by drag, or with the arrow keys in reorder mode. */
export const Reorder: Story = {
  render: (args) => <StatefulPicker {...args} initial={["whale"]} defaultOpen />,
};

/**
 * The sheet with editing and reordering. Each row's ⋯ turns the sheet into its Edit tag view, and
 * the ⋯ in the header into Tag options, each with a back button. Reorder mode ends with Done.
 */
export const SheetEditAndReorder: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: (args) => <StatefulPicker {...args} initial={["whale"]} variant="sheet" defaultOpen />,
};
