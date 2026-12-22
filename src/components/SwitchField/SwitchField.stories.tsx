import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, within } from "storybook/test";
import { NON_VISUAL_STORY_PARAMETERS } from "../../storybook";
import { SwitchField } from "./SwitchField";

const meta = {
  title: "Components/SwitchField",
  component: SwitchField,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=87-4101&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["default", "small", "xsmall"],
    },
    orientation: {
      control: "select",
      options: ["right", "left"],
    },
    disabled: {
      control: "boolean",
    },
    infoText: {
      control: "text",
    },
  },
} satisfies Meta<typeof SwitchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Toggle",
    helperText: "Helper",
  },
};

export const WithInfo: Story = {
  args: {
    label: "Toggle",
    helperText: "Helper",
    infoText: "Info text",
  },
};

export const LabelOnly: Story = {
  args: {
    label: "Notifications",
  },
};

export const Disabled: Story = {
  args: {
    label: "Toggle",
    helperText: "Helper",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Toggle",
    helperText: "Helper",
    disabled: true,
    checked: true,
  },
};

export const ControlledExample: Story = {
  parameters: NON_VISUAL_STORY_PARAMETERS,
  name: "Controlled",
  render: function ControlledRender() {
    const [checked, setChecked] = useState(false);
    return (
      <SwitchField
        label="Notifications"
        helperText="Get notified about new updates"
        checked={checked}
        onCheckedChange={setChecked}
      />
    );
  },
};

export const UncontrolledExample: Story = {
  parameters: NON_VISUAL_STORY_PARAMETERS,
  name: "Uncontrolled",
  render: () => (
    <div className="flex flex-col gap-4">
      <SwitchField label="Notifications" helperText="Default (unchecked)" />
      <SwitchField label="Dark mode" helperText="Default checked" defaultChecked />
    </div>
  ),
};

/**
 * `size="xsmall"` with a label only, with helper text and with an info tooltip. The
 * switch is centred on the label row in each.
 */
export const ExtraSmall: Story = {
  render: () => (
    <div className="flex w-[320px] flex-col gap-6">
      <SwitchField size="xsmall" label="Free preview" labelWeight="regular" checked={true} />
      <SwitchField
        size="xsmall"
        label="Free preview"
        labelWeight="regular"
        helperText="Fans see this before they pay"
        checked={false}
      />
      <SwitchField
        size="xsmall"
        label="Free preview"
        labelWeight="regular"
        infoText="Fans see this before they pay"
        checked={true}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const toggle of within(canvasElement).getAllByRole("switch")) {
      const row = canvasElement.querySelector(`label[for="${toggle.id}"]`)?.parentElement;
      const toggleBox = toggle.getBoundingClientRect();
      const rowBox = row?.getBoundingClientRect();
      await expect(toggleBox.top + toggleBox.height / 2).toBeCloseTo(
        (rowBox?.top ?? 0) + (rowBox?.height ?? 0) / 2,
        0,
      );
    }
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span className="typography-body-small-14px-semibold text-content-secondary">
          Default - Right orientation
        </span>
        <SwitchField label="Toggle" helperText="Helper" orientation="right" checked={true} />
      </div>
      <div className="flex flex-col gap-3">
        <span className="typography-body-small-14px-semibold text-content-secondary">
          Default - Left orientation
        </span>
        <SwitchField label="Toggle" helperText="Helper" orientation="left" checked={true} />
      </div>
      <div className="flex flex-col gap-3">
        <span className="typography-body-small-14px-semibold text-content-secondary">
          Small - Right orientation
        </span>
        <SwitchField
          label="Toggle"
          helperText="Helper"
          size="small"
          orientation="right"
          checked={true}
        />
      </div>
      <div className="flex flex-col gap-3">
        <span className="typography-body-small-14px-semibold text-content-secondary">
          Small - Left orientation
        </span>
        <SwitchField
          label="Toggle"
          helperText="Helper"
          size="small"
          orientation="left"
          checked={true}
        />
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};
