import type { Meta, StoryObj } from "@storybook/react";
import { expect, getDefaultNormalizer, within } from "storybook/test";
import { Divider } from "./Divider";

const resolveColor = (token: string, host: HTMLElement) => {
  const probe = document.createElement("div");
  probe.style.backgroundColor = `var(${token})`;
  host.append(probe);
  const color = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return color;
};

const LINE_BY_VARIANT = {
  default: { height: "1px", colorToken: "--color-border-primary", gap: "8px" },
  strong: { height: "2px", colorToken: "--color-border-strong", gap: "12px" },
} as const;

const expectLabelledLines = async ({
  canvasElement,
  args,
}: {
  canvasElement: HTMLElement;
  args: { label?: string; variant?: keyof typeof LINE_BY_VARIANT };
}) => {
  if (!args.label) return;
  const expected = LINE_BY_VARIANT[args.variant ?? "default"];
  const label = within(canvasElement).getByText(args.label, {
    normalizer: getDefaultNormalizer({ trim: false, collapseWhitespace: false }),
  });
  const row = label.parentElement as HTMLElement;
  const color = resolveColor(expected.colorToken, row);
  await expect(color).not.toBe("rgba(0, 0, 0, 0)");
  for (const line of [label.previousElementSibling, label.nextElementSibling]) {
    if (!line) throw new Error("expected a line on each side of the label");
    await expect(getComputedStyle(line).height).toBe(expected.height);
    await expect(getComputedStyle(line).backgroundColor).toBe(color);
  }
  await expect(getComputedStyle(row).columnGap).toBe(expected.gap);
};

const meta = {
  title: "Components/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=1480-471",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: ["default", "strong"] },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const WithText: Story = {
  args: {
    label: "or",
  },
  play: expectLabelledLines,
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const CustomText: Story = {
  args: {
    label: "Custom label",
  },
  play: expectLabelledLines,
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const Strong: Story = {
  args: {
    variant: "strong",
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const StrongWithText: Story = {
  args: {
    variant: "strong",
    label: "or",
  },
  play: expectLabelledLines,
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const InContent: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <p className="text-sm">Section 1</p>
      <Divider />
      <p className="text-sm">Section 2</p>
      <Divider label="or" />
      <p className="text-sm">Section 3</p>
    </div>
  ),
};
