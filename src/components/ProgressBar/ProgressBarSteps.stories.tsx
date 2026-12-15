import type { Meta, StoryObj } from "@storybook/react";
import { expect, waitFor, within } from "storybook/test";
import { ProgressBarSteps } from "./ProgressBarSteps";

const meta = {
  title: "Components/ProgressBarSteps",
  component: ProgressBarSteps,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=18411-91424",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    steps: { control: { type: "number", min: 1, max: 12 } },
    value: { control: { type: "number", min: 0, max: 12 } },
    size: { control: "select", options: ["default", "small", "thin"] },
    variant: { control: "select", options: ["brand", "mono", "stepProgress"] },
  },
  args: {
    className: "w-[300px]",
    steps: 4,
    value: 1,
  },
} satisfies Meta<typeof ProgressBarSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = {
  args: {
    variant: "brand",
  },
};

export const Mono: Story = {
  args: {
    variant: "mono",
  },
};

export const BrandSmall: Story = {
  args: {
    variant: "brand",
    size: "small",
  },
};

export const MonoSmall: Story = {
  args: {
    variant: "mono",
    size: "small",
  },
};

export const StepProgressThin: Story = {
  globals: { palette: "v2" },
  args: {
    steps: 7,
    value: 2,
    variant: "stepProgress",
    size: "thin",
  },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole("progressbar");
    const segments = [...bar.children];
    const [first, second, third] = segments as [Element, Element, Element];
    await expect(segments.map((segment) => segment.getBoundingClientRect().height)).toEqual(
      Array(7).fill(2),
    );
    await expect(second.getBoundingClientRect().left - first.getBoundingClientRect().right).toBe(4);
    await expect(getComputedStyle(first).backgroundColor).toBe("rgb(73, 242, 100)");
    const borderPrimary = document.createElement("div");
    borderPrimary.style.backgroundColor = "var(--color-border-primary)";
    bar.after(borderPrimary);
    await waitFor(() =>
      expect(getComputedStyle(third).backgroundColor).toBe(
        getComputedStyle(borderPrimary).backgroundColor,
      ),
    );
    borderPrimary.remove();
  },
};

export const HalfComplete: Story = {
  args: {
    steps: 6,
    value: 3,
    variant: "brand",
  },
};

export const Complete: Story = {
  args: {
    steps: 4,
    value: 4,
    variant: "brand",
  },
};
