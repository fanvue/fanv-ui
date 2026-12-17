import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { V2_PALETTE_STORY_PARAMETERS } from "../../storybook";
import { GenerationStatus, type GenerationStatusState } from "./GenerationStatus";

const ICON_COLORS: Partial<Record<GenerationStatusState, string>> = {
  failed: "rgb(248, 88, 99)",
  rejected: "rgb(255, 194, 64)",
};

const meta = {
  title: "Components/GenerationStatus",
  component: GenerationStatus,
  globals: { palette: "v2" },
  parameters: {
    ...V2_PALETTE_STORY_PARAMETERS,
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=24206-1266",
    },
  },
  tags: ["autodocs"],
  args: { className: "w-90.25" },
  play: async ({ canvasElement, args }) => {
    const region = within(canvasElement).getByRole("status");
    const row = region.parentElement?.parentElement as HTMLElement;
    const icon = row.querySelector("svg") as SVGSVGElement;
    const [title, description] = [...region.children] as [HTMLElement, HTMLElement];
    const box = (element: Element) => element.getBoundingClientRect();
    const button = within(canvasElement).queryByRole("button");
    const iconColor = ICON_COLORS[args.state];
    const still = iconColor || matchMedia("(prefers-reduced-motion: reduce)").matches;
    await document.fonts.ready;
    await expect({
      icon: [box(icon).left - box(row).left, box(icon).top - box(row).top, box(icon).width],
      iconGap: box(region).left - box(icon).right,
      textGap: box(description).top - box(title).bottom,
      actionGap: button && box(button).top - box(region).bottom,
      lines: [box(title).height, box(description).height % 16],
    }).toEqual({
      icon: [8, 0, 20],
      iconGap: 12,
      textGap: 4,
      actionGap: args.action ? 12 : null,
      lines: [18, 0],
    });
    await expect(getComputedStyle(title).animationName).toBe(still ? "none" : "fv-shimmer-text");
    await expect(getComputedStyle(icon).color).toBe(iconColor ?? getComputedStyle(row).color);
  },
} satisfies Meta<typeof GenerationStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In progress. The title shimmers and there is nothing to press. */
export const Working: Story = {
  args: {
    state: "working",
    title: "Creating her looks",
    description: "About 2 minutes. Keep building your profile and they’ll appear here.",
  },
};

/** Taking longer than usual. */
export const Slow: Story = {
  args: {
    state: "slow",
    title: "Still creating her looks",
    description: "Taking longer than usual. You can leave, we’ll notify you.",
    action: { label: "Notify me" },
  },
};

/** Something broke on our side. */
export const Failed: Story = {
  args: {
    state: "failed",
    title: "Couldn’t create her looks",
    description: "Something went wrong on our side. Your answers are saved.",
    action: { label: "Try again" },
  },
};

/** The request was refused by moderation. */
export const Rejected: Story = {
  args: {
    state: "rejected",
    title: "We can’t create this look",
    description: "Part of the description goes against our content rules.",
    action: { label: "Edit description" },
  },
};
