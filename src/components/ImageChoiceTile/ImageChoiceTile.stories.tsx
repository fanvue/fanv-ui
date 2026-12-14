import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { ImageChoiceTile } from "./ImageChoiceTile";

const LOOKS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
];

const meta = {
  title: "Components/ImageChoiceTile",
  component: ImageChoiceTile,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/VHEiyE3pDbhjnh90V8eTW1/?node-id=11112-5442",
    },
  },
  tags: ["autodocs"],
  args: {
    value: "look-1",
    label: "Look 1",
    image: <img src={LOOKS[0]} alt="" />,
  },
  render: (args) => (
    <RadioGroup aria-label="Looks" className="w-[176.5px]" defaultValue="look-1">
      <ImageChoiceTile {...args} />
    </RadioGroup>
  ),
} satisfies Meta<typeof ImageChoiceTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Selected: Story = {};

export const Unselected: Story = {
  args: { value: "look-2", label: "Look 2" },
};

export const WithExpand: Story = {
  args: { onExpand: () => {} },
};

function LooksGrid() {
  const [look, setLook] = useState("look-1");
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="flex w-[361px] flex-col gap-2">
      <RadioGroup
        aria-label="Looks"
        className="grid grid-cols-2 gap-2"
        value={look}
        onValueChange={setLook}
      >
        {LOOKS.map((src, index) => (
          <ImageChoiceTile
            key={src}
            value={`look-${index + 1}`}
            label={`Look ${index + 1}`}
            image={<img src={src} alt="" />}
            onExpand={() => setExpanded(`Look ${index + 1}`)}
            expandLabel={`Expand look ${index + 1}`}
          />
        ))}
      </RadioGroup>
      <p className="typography-body-small-14px-regular text-content-secondary">
        {expanded ? `Expanded: ${expanded}` : "Nothing expanded"}
      </p>
    </div>
  );
}

export const Grid: Story = {
  globals: { palette: "v2" },
  render: () => <LooksGrid />,
};

export const GridMeasurements: Story = {
  globals: { palette: "v2", theme: "dark" },
  render: () => <LooksGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("radio", { name: "Look 1" });
    const second = canvas.getByRole("radio", { name: "Look 2" });
    const firstBox = first.getBoundingClientRect();
    const secondBox = second.getBoundingClientRect();
    await expect(firstBox.width).toBeCloseTo(176.5, 1);
    await expect(firstBox.height).toBeCloseTo(176.5, 1);
    await expect(secondBox.left - firstBox.right).toBeCloseTo(8, 1);
    await expect(getComputedStyle(first).borderTopLeftRadius).toBe("16px");

    const check = [...first.querySelectorAll("svg")].find(
      (icon) => icon.getBoundingClientRect().width > 0,
    );
    if (!check) throw new Error("no visible check icon");
    const checkBox = check.getBoundingClientRect();
    await expect(checkBox.width).toBe(24);
    await expect(firstBox.right - checkBox.right).toBe(8);
    await expect(firstBox.bottom - checkBox.bottom).toBe(8);

    const ring = first.querySelector("[data-testid=image-choice-tile-ring]") as HTMLElement;
    const unselectedRing = second.querySelector(
      "[data-testid=image-choice-tile-ring]",
    ) as HTMLElement;
    await expect(getComputedStyle(unselectedRing).borderTopWidth).toBe("0px");
    await expect(getComputedStyle(ring).borderTopWidth).toBe("2px");
    await expect(getComputedStyle(ring).borderTopColor).toBe("rgb(255, 255, 255)");
    await expect(getComputedStyle(check).color).toBe("rgb(255, 255, 255)");

    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowRight}");
    const third = canvas.getByRole("radio", { name: "Look 3" });
    await expect(third).toHaveFocus();
    await expect(
      getComputedStyle(third.querySelector("[data-testid=image-choice-tile-ring]") as HTMLElement)
        .boxShadow,
    ).toContain("inset");
    await userEvent.keyboard(" ");
    await waitFor(() => expect(third).toHaveAttribute("aria-checked", "true"));

    await userEvent.click(canvas.getByRole("button", { name: "Expand look 4" }));
    await expect(canvas.getByText("Expanded: Look 4")).toBeInTheDocument();
    await expect(canvas.getByRole("radio", { name: "Look 4" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  },
};
