import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "storybook/test";
import { tokenRadius } from "../../storybook";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["text", "circular", "rectangular", "rounded"],
    },
    radius: {
      control: "select",
      options: [undefined, "sm", "md", "lg"],
    },
    animation: {
      control: "select",
      options: ["pulse", "wave", false],
    },
    width: { control: "text" },
    height: { control: "text" },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every variant, plus all three animation modes. */
export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-col gap-4">
      <Skeleton variant="text" width={200} />
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={240} height={120} />
      <Skeleton variant="rounded" width={240} height={120} />
      <Skeleton variant="rectangular" width={240} height={120} animation="wave" />
      <Skeleton variant="rectangular" width={240} height={120} animation={false} />
    </div>
  ),
};

export const Default: Story = {
  args: {
    width: 200,
    height: 20,
  },
};

const RADIUS_CASES = [
  { id: "unset", radius: undefined, className: undefined, expected: 0 },
  { id: "sm", radius: "sm", className: undefined, expected: 12 },
  { id: "md", radius: "md", className: undefined, expected: 16 },
  { id: "lg", radius: "lg", className: undefined, expected: 24 },
  { id: "sm-class-xl", radius: "sm", className: "rounded-xl", expected: 32 },
] as const;

/**
 * Every `radius` value on a rectangular skeleton, with an unset baseline. A consumer `className`
 * radius still wins over `radius`.
 */
export const Radius: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-4">
      {RADIUS_CASES.map(({ id, radius, className }) => (
        <Skeleton
          key={id}
          data-testid={`skeleton-${id}`}
          variant="rectangular"
          radius={radius}
          className={className}
          width={160}
          height={120}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const { id, expected } of RADIUS_CASES) {
      const el = canvasElement.querySelector(`[data-testid="skeleton-${id}"]`);
      expect(el).not.toBeNull();
      if (el) {
        expect(getComputedStyle(el).borderTopLeftRadius).toBe(tokenRadius(expected));
      }
    }
  },
};

export const AvatarWithText: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Skeleton variant="circular" width={48} height={48} />
      <div className="flex-1 space-y-1">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <div className="w-72 space-y-3">
      <Skeleton variant="rectangular" width="100%" height={160} />
      <div className="flex items-center gap-3 px-2">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="flex-1 space-y-1">
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="50%" />
        </div>
      </div>
      <div className="space-y-1 px-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" width="90%" />
      </div>
    </div>
  ),
};

export const WrappingChildren: Story = {
  render: () => (
    <Skeleton variant="rounded">
      <div className="h-24 w-64">Content shape preserved</div>
    </Skeleton>
  ),
};
