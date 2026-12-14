import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { OptionCarousel } from "./OptionCarousel";

const gym = [
  "1534438327276-14e5300c3a48",
  "1571019613454-1cb2f99b2d8b",
  "1517836357463-d25dfeac3438",
];
const beach = ["1507525428034-b723cf961d3e", "1519046904884-53103b34b206"];

const images = (ids: string[], size: string, className: string) =>
  ids.map((id, index) => (
    <img
      key={id}
      src={`https://images.unsplash.com/photo-${id}?${size}&fit=crop`}
      alt={`Option ${index + 1}`}
      className={className}
    />
  ));

const pictures = images([...gym, beach[0] ?? ""], "w=480&h=480", "size-60 rounded-lg object-cover");

const meta = {
  title: "Components/OptionCarousel",
  component: OptionCarousel,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library",
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[393px] py-6">
        <Story />
      </div>
    ),
  ],
  args: { title: "Gym set", slideWidth: 240, children: pictures },
} satisfies Meta<typeof OptionCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Banner: Story = {
  args: {
    title: "Beach banner",
    slideWidth: "calc(100cqw - 64px)",
    children: images(
      [...beach, gym[0] ?? ""],
      "w=1000&h=280",
      "aspect-329/92 w-full rounded-md object-cover",
    ),
  },
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole("region").getBoundingClientRect();
    const slide = within(canvasElement)
      .getByRole("group", { name: "1 of 3" })
      .getBoundingClientRect();
    await expect([slide.width, slide.left - region.left]).toEqual([329, 32]);
  },
};

export const SingleSlide: Story = { args: { children: pictures[0] } };

export const KeyboardNavigation: Story = {
  args: { onIndexChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("group", { name: "1 of 4" }).parentElement?.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(canvas.getByText("Gym set · 2 of 4")).toBeVisible());
    await waitFor(() => expect(args.onIndexChange).toHaveBeenCalledWith(1));
  },
};

export const LibraryMeasurements: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(getComputedStyle(canvas.getByText("Gym set · 1 of 4")).fontSize).toBe("14px");
    const dots = canvasElement.querySelectorAll("[aria-hidden='true'] > span");
    const [first, second] = Array.from(dots, (dot) => dot.getBoundingClientRect());
    await expect([first?.width, first?.height, (second?.left ?? 0) - (first?.left ?? 0)]).toEqual([
      6, 6, 12,
    ]);
    const active = canvas.getByRole("group", { name: "1 of 4" });
    const inactive = getComputedStyle(canvas.getByRole("group", { name: "2 of 4" }));
    await expect(getComputedStyle(active.parentElement as HTMLElement).columnGap).toBe("12px");
    await expect([inactive.opacity, inactive.scale]).toEqual(["0.5", "0.85"]);
    await expect(active.getBoundingClientRect().width).toBe(240);
  },
};

export const StartsOnDefaultIndex: Story = {
  args: { defaultIndex: 2 },
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole("region").getBoundingClientRect();
    const slide = within(canvasElement)
      .getByRole("group", { name: "3 of 4" })
      .getBoundingClientRect();
    await expect(slide.left + slide.width / 2 - region.left).toBe(region.width / 2);
  },
};
