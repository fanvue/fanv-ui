import type { Meta, StoryObj } from "@storybook/react";
import { expect, waitFor, within } from "storybook/test";
import {
  NON_VISUAL_STORY_PARAMETERS,
  tokenRadius,
  V2_PALETTE_STORY_PARAMETERS,
} from "../../storybook";
import { AIIcon } from "../Icons/AIIcon";
import { UserIcon } from "../Icons/UserIcon";
import { Radio } from "../Radio/Radio";
import { RadioGroup } from "./RadioGroup";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=9291-9370&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    disabled: {
      control: "boolean",
    },
  },
  render: (args) => (
    <RadioGroup {...args} aria-label="Options" className="flex flex-col gap-4">
      <Radio label="Option 1" value="option1" />
      <Radio label="Option 2" value="option2" />
      <Radio label="Option 3" value="option3" />
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: "option1",
  },
};

export const Small: Story = {
  args: {
    defaultValue: "option1",
  },
  render: (args) => (
    <RadioGroup {...args} aria-label="Small options" className="flex flex-col gap-4">
      <Radio size="small" label="Option 1" value="option1" />
      <Radio size="small" label="Option 2" value="option2" />
      <Radio size="small" label="Option 3" value="option3" />
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "option1",
  },
  render: (args) => (
    <RadioGroup {...args} aria-label="Disabled options" className="flex flex-col gap-4">
      <Radio label="Option 1" value="option1" />
      <Radio label="Option 2" value="option2" />
      <Radio label="Option 3" value="option3" />
    </RadioGroup>
  ),
};

const ringColor = (element: HTMLElement) =>
  getComputedStyle(element).boxShadow.match(/(rgba?\([^)]*\)) 0px 0px 0px 1px inset/)?.[1];

export const Card: Story = {
  parameters: V2_PALETTE_STORY_PARAMETERS,
  globals: { palette: "v2" },
  args: {
    defaultValue: "ai",
  },
  render: (args) => (
    <div className="w-90.25">
      <RadioGroup {...args} aria-label="Creator type" className="flex flex-col gap-3">
        <Radio
          variant="card"
          value="person"
          label="I'm a real person"
          helperText="Your content is not made using AI."
          icon={<UserIcon filled />}
        />
        <Radio
          variant="card"
          value="ai"
          label="I'm an AI creator"
          helperText="Your content is made using AI."
          icon={<AIIcon filled />}
        />
      </RadioGroup>
    </div>
  ),
};

export const CardV2Dark: Story = {
  name: "Card (v2 dark)",
  tags: ["!dev", "!autodocs"],
  parameters: NON_VISUAL_STORY_PARAMETERS,
  args: Card.args,
  globals: { palette: "v2", theme: "dark" },
  render: Card.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const person = canvas.getByRole("radio", { name: "I'm a real person" });
    const ai = canvas.getByRole("radio", { name: "I'm an AI creator" });
    const card = getComputedStyle(ai);

    await expect(ai.getBoundingClientRect().width).toBe(361);
    await expect(ai.getBoundingClientRect().height).toBe(78);
    await expect(person.getBoundingClientRect().bottom + 12).toBe(ai.getBoundingClientRect().top);
    await expect(card.padding).toBe("16px");
    await expect(card.borderRadius).toBe(tokenRadius(16));
    await expect(card.columnGap).toBe("16px");

    const title = within(ai).getByText("I'm an AI creator");
    const description = within(ai).getByText("Your content is made using AI.");
    const text = title.parentElement as HTMLElement;
    const iconSlot = ai.querySelector('[aria-hidden="true"]') as HTMLElement;
    await expect(getComputedStyle(text).rowGap).toBe("4px");
    await expect(getComputedStyle(title).fontSize).toBe("16px");
    await expect(getComputedStyle(title).fontWeight).toBe("600");
    await expect(getComputedStyle(title).lineHeight).toBe("24px");
    await expect(getComputedStyle(description).fontSize).toBe("14px");
    await expect(getComputedStyle(description).lineHeight).toBe("18px");
    await expect(iconSlot.getBoundingClientRect().width).toBe(24);
    await expect(iconSlot.getBoundingClientRect().height).toBe(24);
    await expect(ai.getBoundingClientRect().right - iconSlot.getBoundingClientRect().right).toBe(
      16,
    );

    await waitFor(() => expect(card.backgroundColor).toBe("rgb(26, 26, 26)"));
    await expect(ringColor(ai)).toBe("rgb(255, 255, 255)");
    await expect(ringColor(person)).toBe("rgb(46, 46, 46)");
    await expect(getComputedStyle(description).color).toBe("rgb(141, 141, 141)");
    await expect(getComputedStyle(iconSlot).color).toBe("rgb(255, 255, 255)");
    await expect(
      getComputedStyle(person.querySelector('[aria-hidden="true"]') as HTMLElement).color,
    ).toBe("rgb(141, 141, 141)");

    (ai as HTMLElement & { focus(options: { focusVisible: boolean }): void }).focus({
      focusVisible: true,
    });
    await waitFor(() => expect(ai).toHaveFocus());
    await expect(ringColor(ai)).toBe("rgba(0, 0, 0, 0)");
    await expect(card.boxShadow).toContain("rgb(255, 255, 255) 0px 0px 0px 2px inset");
    await expect(card.borderRadius).toBe(tokenRadius(16));

    ai.blur();
    await waitFor(() => expect(ringColor(ai)).toBe("rgb(255, 255, 255)"));
    await expect(card.boxShadow).not.toContain("0px 0px 0px 2px inset");
  },
};

export const CardDisabled: Story = {
  parameters: V2_PALETTE_STORY_PARAMETERS,
  globals: { palette: "v2" },
  args: {
    defaultValue: "ai",
    disabled: true,
  },
  render: Card.render,
};
