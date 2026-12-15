import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { V2_PALETTE_STORY_PARAMETERS } from "../../storybook";
import { RepeatIcon } from "../Icons/RepeatIcon";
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
  globals: { palette: "v2" },
  parameters: {
    ...V2_PALETTE_STORY_PARAMETERS,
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

function LooksGrid({ name = "Looks" }: { name?: string }) {
  const [look, setLook] = useState("look-1");
  return (
    <RadioGroup
      aria-label={name}
      className="grid w-90.25 grid-cols-2 gap-2"
      value={look}
      onValueChange={setLook}
    >
      {LOOKS.map((src, index) => (
        <ImageChoiceTile
          key={src}
          value={`look-${index + 1}`}
          label={`${name} ${index + 1}`}
          image={<img src={src} alt="" />}
        />
      ))}
    </RadioGroup>
  );
}

const ring = (tile: HTMLElement) =>
  tile.querySelector("[data-testid=image-choice-tile-ring]") as HTMLElement;

const ringLayers = (tile: HTMLElement) =>
  getComputedStyle(ring(tile))
    .boxShadow.split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => layer !== "none" && !layer.startsWith("rgba(0, 0, 0, 0)"));

const token = (scope: HTMLElement, name: string) => {
  const probe = document.createElement("span");
  probe.style.color = `var(${name})`;
  scope.appendChild(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
};

export const Grid: Story = {
  render: () => <LooksGrid />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("radio", { name: "Looks 1" });
    const second = canvas.getByRole("radio", { name: "Looks 2" });
    const firstBox = first.getBoundingClientRect();
    const secondBox = second.getBoundingClientRect();
    await expect(firstBox.width).toBeCloseTo(176.5, 1);
    await expect(firstBox.height).toBeCloseTo(176.5, 1);
    await expect(secondBox.left - firstBox.right).toBeCloseTo(8, 1);
    await expect(getComputedStyle(first).borderTopLeftRadius).toBe("16px");

    const visibleIcon = (tile: HTMLElement) => {
      const icon = [...tile.querySelectorAll("svg")].find(
        (svg) => svg.getBoundingClientRect().width > 0,
      );
      if (!icon) throw new Error("no visible check icon");
      return icon;
    };
    const check = visibleIcon(first);
    const checkBox = check.getBoundingClientRect();
    await expect(checkBox.width).toBe(24);
    await expect(firstBox.right - checkBox.right).toBe(8);
    await expect(firstBox.bottom - checkBox.bottom).toBe(8);
    await expect(getComputedStyle(check).color).toBe(token(first, "--color-icons-always-white"));
    await expect(getComputedStyle(visibleIcon(second)).color).toBe(
      token(second, "--color-icons-secondary"),
    );

    await expect(ringLayers(first)).toEqual([
      `${token(first, "--color-border-selected")} 0px 0px 0px 2px inset`,
    ]);
    await expect(ringLayers(second)).toEqual([]);

    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowRight}");
    const third = canvas.getByRole("radio", { name: "Looks 3" });
    await expect(third).toHaveFocus();
    await userEvent.keyboard(" ");
    await waitFor(() => expect(third).toHaveAttribute("aria-checked", "true"));
  },
};

export const FocusRings: Story = {
  globals: { palette: "v2", theme: "light" },
  render: () => (
    <div className="flex flex-col gap-4">
      <LooksGrid name="Light" />
      <div className="dark rounded-md bg-background-primary p-4">
        <LooksGrid name="Dark" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const light = canvas.getByRole("radio", { name: "Light 1" });
    const dark = canvas.getByRole("radio", { name: "Dark 1" });

    const widths: string[] = [];
    for (const tile of [light, dark]) {
      await expect(ringLayers(tile)).toHaveLength(1);
      await userEvent.click(tile);
      await userEvent.keyboard("{ArrowRight}{ArrowLeft}");
      await expect(tile).toHaveFocus();
      await expect(tile).toHaveAttribute("aria-checked", "true");
      await expect(tile.matches(":focus-visible")).toBe(true);
      const [layer, ...extra] = ringLayers(tile);
      await expect(extra).toEqual([]);
      await expect(getComputedStyle(tile).boxShadow).toBe("none");
      widths.push(String(layer).replace(/^rgba?\([^)]*\) /, ""));
      await expect(layer).toContain(token(tile, "--fv-focus-ring-color"));
    }
    await expect(widths).toEqual(["0px 0px 0px 2px inset", "0px 0px 0px 2px inset"]);
    await expect(token(light, "--fv-focus-ring-color")).not.toBe(
      token(light, "--color-border-selected"),
    );

    const darkUnselected = canvas.getByRole("radio", { name: "Dark 2" });
    await expect(ringLayers(darkUnselected)).toEqual([]);
    await userEvent.keyboard("{ArrowRight}");
    await expect(darkUnselected).toHaveFocus();
    await expect(ringLayers(darkUnselected)).toEqual([
      `${token(darkUnselected, "--fv-focus-ring-color")} 0px 0px 0px 2px inset`,
    ]);
  },
};

const CAPTIONED = ["Brown", "Blonde", "Black", "Strawberry blonde"];

function CaptionedRow({ shape }: { shape: "swatch" | "photo" }) {
  return (
    <RadioGroup aria-label="Options" defaultValue="Brown" className="flex items-start gap-2">
      <ImageChoiceTile shape={shape} value="any" label="Any" image={<RepeatIcon size={24} />} />
      {CAPTIONED.map((label, index) => (
        <ImageChoiceTile
          key={label}
          shape={shape}
          value={label}
          label={label}
          image={
            label === "Black" ? (
              <picture>
                <img src={LOOKS[index]} alt="" className="size-full object-cover" />
              </picture>
            ) : (
              <img src={LOOKS[index]} alt="" />
            )
          }
        />
      ))}
    </RadioGroup>
  );
}

async function measureCaptioned(
  canvasElement: HTMLElement,
  media: { width: number; height: number; radius: string; fill: string },
  captionSize: string,
) {
  const canvas = within(canvasElement);
  const any = canvas.getByRole("radio", { name: "Any" });
  const brown = canvas.getByRole("radio", { name: "Brown" });
  const blonde = canvas.getByRole("radio", { name: "Blonde" });
  const selectedRing = `${token(brown, "--color-border-selected")} 0px 0px 0px 2px inset`;
  const box = ring(brown).getBoundingClientRect();
  await expect(box.width).toBe(media.width);
  await expect(box.height).toBe(media.height);
  await expect(getComputedStyle(ring(brown)).borderTopLeftRadius).toBe(media.radius);
  await expect(getComputedStyle(ring(any).parentElement as HTMLElement).backgroundColor).toBe(
    token(any, media.fill),
  );
  const anyIcon = any.querySelector("svg") as SVGElement;
  await expect(anyIcon.getBoundingClientRect().width).toBe(24);
  const black = canvas.getByRole("radio", { name: "Black" });
  const picture = black.querySelector("picture") as HTMLElement;
  await expect(picture.getBoundingClientRect().width).toBe(media.width);
  await expect(picture.getBoundingClientRect().height).toBe(media.height);
  await expect(ringLayers(brown)).toEqual([selectedRing]);
  await expect(ringLayers(blonde)).toEqual([
    `${token(blonde, "--color-neutral-alphas-50")} 0px 0px 0px 1px inset`,
  ]);
  const caption = canvas.getByText("Blonde");
  await expect(getComputedStyle(caption).fontSize).toBe(captionSize);
  await expect(getComputedStyle(caption).fontWeight).toBe("500");
  await expect(getComputedStyle(caption).color).toBe(token(blonde, "--color-content-tertiary"));
  await expect(getComputedStyle(canvas.getByText("Brown")).color).toBe(
    token(brown, "--color-content-primary"),
  );
  await expect(caption.getBoundingClientRect().top - box.bottom).toBe(8);
  await expect(blonde.getBoundingClientRect().left - brown.getBoundingClientRect().right).toBe(8);
  const long = canvas.getByRole("radio", { name: "Strawberry blonde" });
  const longCaption = canvas.getByText("Strawberry blonde");
  await expect(long.getBoundingClientRect().width).toBe(media.width);
  await expect(longCaption.scrollWidth).toBeGreaterThan(longCaption.clientWidth);
  await expect(longCaption.getBoundingClientRect().right).toBeLessThanOrEqual(
    long.getBoundingClientRect().right,
  );
  await userEvent.click(brown);
  await userEvent.keyboard("{ArrowRight>}");
  await waitFor(() => expect(blonde).toHaveFocus());
  await userEvent.keyboard("{/ArrowRight}");
  await expect(blonde.matches(":focus-visible")).toBe(true);
  await expect(ringLayers(blonde)).toEqual([
    `${token(blonde, "--fv-focus-ring-color")} 0px 0px 0px 2px inset`,
  ]);
  await expect(blonde).toHaveAttribute("aria-checked", "true");
  await userEvent.click(any);
  await expect(any).toHaveAttribute("aria-checked", "true");
}

export const Swatches: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/VHEiyE3pDbhjnh90V8eTW1/?node-id=11112-5052",
    },
  },
  render: () => <CaptionedRow shape="swatch" />,
  play: ({ canvasElement }) =>
    measureCaptioned(
      canvasElement,
      { width: 48, height: 48, radius: "9999px", fill: "--color-buttons-secondary-default" },
      "10px",
    ),
};

export const Photos: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/VHEiyE3pDbhjnh90V8eTW1/?node-id=11112-4886",
    },
  },
  render: () => <CaptionedRow shape="photo" />,
  play: ({ canvasElement }) =>
    measureCaptioned(
      canvasElement,
      { width: 80, height: 100, radius: "12px", fill: "--color-border-primary" },
      "12px",
    ),
};
