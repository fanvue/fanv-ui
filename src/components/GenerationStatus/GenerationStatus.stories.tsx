import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { V2_PALETTE_STORY_PARAMETERS } from "../../storybook";
import { GenerationStatus } from "./GenerationStatus";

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
  argTypes: {
    state: { control: "inline-radio", options: ["working", "slow", "failed", "rejected"] },
    title: { control: "text" },
    description: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="w-90.25">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GenerationStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

async function expectFigmaLayout(canvasElement: HTMLElement, rowHeight: number) {
  const region = within(canvasElement).getByRole("status");
  const row = region.parentElement?.parentElement as HTMLElement;
  const icon = row.querySelector("svg") as SVGSVGElement;
  const [title, description] = [...region.children] as [HTMLElement, HTMLElement];
  const box = (element: Element) => element.getBoundingClientRect();

  await document.fonts.ready;
  await expect(box(row).width).toBe(361);
  await expect(box(row).height).toBe(rowHeight);
  await expect(box(icon).left - box(row).left).toBe(8);
  await expect(box(icon).top).toBe(box(row).top);
  await expect([box(icon).width, box(icon).height]).toEqual([20, 20]);
  await expect(box(region).left - box(icon).right).toBe(12);
  await expect(box(description).top - box(title).bottom).toBe(4);
  const button = within(canvasElement).queryByRole("button");
  if (button) {
    await expect(box(button).top - box(region).bottom).toBe(12);
    await expect(box(button).height).toBe(24);
  }
  return { icon, title };
}

/** In progress. The title shimmers and there is nothing to press. */
export const Working: Story = {
  args: {
    state: "working",
    title: "Creating her looks",
    description: "About 2 minutes. Keep building your profile and they’ll appear here.",
  },
  play: async ({ canvasElement }) => {
    const { title } = await expectFigmaLayout(canvasElement, 54);
    await expect(getComputedStyle(title).animationName).toBe("fv-shimmer-text");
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
  play: async ({ canvasElement }) => {
    await expectFigmaLayout(canvasElement, 90);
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
  play: async ({ canvasElement }) => {
    const { icon } = await expectFigmaLayout(canvasElement, 90);
    await expect(getComputedStyle(icon).color).toBe("rgb(248, 88, 99)");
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
  play: async ({ canvasElement }) => {
    const { icon } = await expectFigmaLayout(canvasElement, 74);
    await expect(getComputedStyle(icon).color).toBe("rgb(255, 194, 64)");
  },
};
