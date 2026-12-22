import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { themeModes } from "../../../.storybook/chromaticModes";
import { Button } from "../Button/Button";
import { FilterSheet, FilterSheetCheckList } from "./FilterSheet";

const meta = {
  title: "Components/FilterSheet",
  component: FilterSheet,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library",
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof FilterSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

const PLATFORMS = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "x", label: "X" },
  { value: "youtube", label: "YouTube" },
];

export const Default: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    title: "Platform",
    resetLabel: "Reset",
    onReset: () => {},
    confirmLabel: "Confirm",
    onConfirm: () => {},
    children: null,
  },
  render: function DefaultStory() {
    const [open, setOpen] = React.useState(true);
    const [applied, setApplied] = React.useState<string[]>(["instagram", "youtube"]);
    const [draft, setDraft] = React.useState<string[]>(applied);
    return (
      <>
        <Button
          onClick={() => {
            setDraft(applied);
            setOpen(true);
          }}
        >
          Platform
        </Button>
        <FilterSheet
          open={open}
          onOpenChange={setOpen}
          title="Platform"
          resetLabel="Reset"
          onReset={() => setDraft([])}
          resetDisabled={draft.length === 0}
          confirmLabel="Confirm"
          onConfirm={() => setApplied(draft)}
        >
          <FilterSheetCheckList
            aria-label="Platform"
            options={PLATFORMS}
            value={draft}
            onValueChange={setDraft}
          />
        </FilterSheet>
      </>
    );
  },
};

const TAGS = Array.from({ length: 16 }, (_, index) => ({
  value: `tag-${index + 1}`,
  label: `Tag ${index + 1}`,
}));

export const LongListNothingPicked: Story = {
  args: Default.args,
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: { modes: themeModes("-mobile", { viewport: 375 }) },
  },
  render: function LongListStory() {
    const [open, setOpen] = React.useState(true);
    const [applied, setApplied] = React.useState<string[]>([]);
    const [draft, setDraft] = React.useState<string[]>([]);
    return (
      <>
        <Button
          onClick={() => {
            setDraft(applied);
            setOpen(true);
          }}
        >
          Tags
        </Button>
        <FilterSheet
          open={open}
          onOpenChange={setOpen}
          title="Tags"
          resetLabel="Reset"
          onReset={() => setDraft([])}
          resetDisabled={draft.length === 0}
          confirmLabel="Confirm"
          onConfirm={() => setApplied(draft)}
        >
          <FilterSheetCheckList
            aria-label="Tags"
            options={TAGS}
            value={draft}
            onValueChange={setDraft}
          />
        </FilterSheet>
      </>
    );
  },
};
