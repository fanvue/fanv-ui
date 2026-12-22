import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { NON_VISUAL_STORY_PARAMETERS, V2_PALETTE_STORY_PARAMETERS } from "../../storybook";
import { Button } from "../Button/Button";
import { TextArea } from "./TextArea";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=1012-1736&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["48", "40", "32"],
    },
    label: {
      control: "text",
    },
    helperText: {
      control: "text",
    },
    errorMessage: {
      control: "text",
    },
    placeholder: {
      control: "text",
    },
    disabled: {
      control: "boolean",
    },
    error: {
      control: "boolean",
    },
    validated: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
    showClearButton: {
      control: "boolean",
    },
    minRows: {
      control: "number",
    },
    maxRows: {
      control: "number",
    },
    resizable: {
      control: "boolean",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "375px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Label",
    placeholder: "Text Area",
  },
};

export const WithoutLabel: Story = {
  args: {
    placeholder: "No label",
    "aria-label": "Description",
  },
};

export const WithClearButton: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description...",
    showClearButton: true,
    defaultValue: "This text can be cleared",
  },
};

export const WithMinRows: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description...",
    minRows: 5,
  },
};

export const WithMaxRows: Story = {
  args: {
    label: "Description",
    placeholder: "Try typing many lines...",
    maxRows: 8,
    defaultValue: "Line 1\nLine 2\nLine 3\nLine 4\nLine 5",
    helperText: "Maximum 8 rows visible, scroll for more",
  },
};

export const WithMinAndMaxRows: Story = {
  args: {
    label: "Description",
    placeholder: "Starts with 3 rows, max 10 rows",
    minRows: 3,
    maxRows: 10,
  },
};

export const ErrorWithoutMessage: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description...",
    error: true,
    helperText: "This field is required",
    defaultValue: "",
  },
};

export const ErrorWithClearButton: Story = {
  args: {
    label: "Description",
    placeholder: "Enter your description...",
    error: true,
    errorMessage: "Invalid input",
    showClearButton: true,
    defaultValue: "Invalid text",
  },
};

export const FullWidth: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Full Width",
    placeholder: "This field spans the full width",
    fullWidth: true,
  },
};

export const ControlledExample: Story = {
  name: "Controlled",
  parameters: {
    ...NON_VISUAL_STORY_PARAMETERS,
    docs: {
      description: {
        story:
          "TextArea uses `value` and `onChange`. Works with React state and form libraries (e.g. react-hook-form).",
      },
    },
  },
  render: function ControlledExampleRender() {
    const [value, setValue] = useState("");
    const [error, setError] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setValue(e.target.value);
      setError(e.target.value.length > 0 && e.target.value.length < 10);
    };

    const handleClear = () => {
      setValue("");
      setError(false);
    };

    return (
      <div className="flex w-[375px] flex-col gap-4">
        <TextArea
          label="Description"
          placeholder="Enter description (min 10 characters)"
          value={value}
          onChange={handleChange}
          onClear={handleClear}
          showClearButton
          error={error}
          errorMessage={error ? "Description must be at least 10 characters" : undefined}
          helperText={!error ? `${value.length} characters` : undefined}
        />
        <div className="typography-description-12px-regular text-content-secondary">
          Current value: {value || "(empty)"}
        </div>
      </div>
    );
  },
};

export const AllStates: Story = {
  name: "All States",
  render: () => (
    <div className="flex w-[375px] flex-col gap-6">
      <TextArea label="Default" placeholder="Text Area" />
      <TextArea label="With helper" placeholder="Text Area" helperText="Helper text" />
      <TextArea label="With value" defaultValue="Typed text" />
      <TextArea label="With clear button" showClearButton defaultValue="This can be cleared" />
      <TextArea label="With min rows" minRows={4} placeholder="Starts with 4 rows" />
      <TextArea label="Error" error errorMessage="Error message" defaultValue="invalid" />
      <TextArea label="Disabled" placeholder="Text Area" disabled />
      <TextArea label="Disabled with value" defaultValue="Value" disabled />
    </div>
  ),
};

export const NotResizable: Story = {
  args: {
    label: "Description",
    placeholder: "This textarea cannot be resized",
    resizable: false,
    defaultValue: "The resize handle is hidden.",
  },
};

export const TextOverflow: Story = {
  name: "Text Overflow",
  render: () => (
    <div className="flex w-[200px] flex-col gap-6">
      <TextArea
        label="Default"
        defaultValue="https://www.example.com/very/long/url/that/should/not/overflow/the/container/boundary"
      />
      <TextArea
        label="With clear button"
        showClearButton
        defaultValue="https://www.example.com/very/long/url/that/should/not/overflow/the/container/boundary"
      />
      <TextArea
        label="Size 32"
        size="32"
        defaultValue="https://www.example.com/very/long/url/that/should/not/overflow/the/container/boundary"
      />
    </div>
  ),
};

export const AllSizeVariants: Story = {
  name: "All Sizes",
  render: () => (
    <div className="flex w-[375px] flex-col gap-4">
      <TextArea size="48" label="Size 48" placeholder="Default size" />
      <TextArea size="40" label="Size 40" placeholder="Medium size" />
      <TextArea size="32" label="Size 32" placeholder="Compact size" />
    </div>
  ),
};

/**
 * A bare field inside a box the consumer draws, with the box's actions under the text,
 * as in the v2 post composer's caption. The box draws the focus ring.
 */
export const Bare: Story = {
  render: () => (
    <div className="flex w-[452px] flex-col rounded-md bg-surface-secondary focus-within:ring-1 focus-within:ring-border-primary focus-within:ring-inset">
      <TextArea
        variant="bare"
        size="40"
        aria-label="Caption"
        placeholder="Write a caption..."
        minRows={4}
        maxRows={4}
      />
      <div className="flex justify-end p-4">
        <Button size="32">Generate</Button>
      </div>
    </div>
  ),
};

const BARE_BOX_CLASSES =
  "flex w-[452px] flex-col rounded-md bg-surface-secondary pb-4 ring-inset focus-within:ring-1 focus-within:ring-border-primary has-[textarea[aria-invalid]]:ring-1 has-[textarea[aria-invalid]]:ring-error-content has-[textarea:disabled]:opacity-50";

/**
 * The bare field in the box a consumer draws, at each size and in each state. The box
 * shows focus, error and disabled with `focus-within`, `has-[textarea[aria-invalid]]`
 * and `has-[textarea:disabled]`.
 */
export const BareStates: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-6">
      {(["48", "40", "32"] as const).map((size) => (
        <div key={size} className={BARE_BOX_CLASSES}>
          <TextArea
            variant="bare"
            size={size}
            aria-label={`Caption, size ${size}`}
            placeholder={`Size ${size}`}
            minRows={2}
          />
        </div>
      ))}
      <div className={BARE_BOX_CLASSES}>
        <TextArea
          variant="bare"
          size="40"
          aria-label="Caption with a clear button"
          defaultValue="A caption the creator can clear"
          showClearButton
          minRows={2}
        />
      </div>
      <div className={BARE_BOX_CLASSES}>
        <TextArea
          variant="bare"
          size="40"
          aria-label="Validated caption"
          defaultValue="A caption that passed validation"
          validated
          minRows={2}
        />
      </div>
      <div className={BARE_BOX_CLASSES}>
        <TextArea
          variant="bare"
          size="40"
          label="Caption"
          helperText="Up to 4 lines"
          placeholder="Write a caption..."
          minRows={2}
        />
      </div>
      <div className={BARE_BOX_CLASSES}>
        <TextArea
          variant="bare"
          size="40"
          aria-label="Caption with an error"
          defaultValue="A caption that is too long"
          error
          errorMessage="Keep it under 4 lines"
          minRows={2}
        />
      </div>
      <div className={BARE_BOX_CLASSES}>
        <TextArea
          variant="bare"
          size="40"
          aria-label="Disabled caption"
          defaultValue="A caption that can't be edited"
          disabled
          minRows={2}
        />
      </div>
    </div>
  ),
};

/**
 * The input border token and the 1px focus stroke under the v2 palette. Snapshotted
 * with the v2 palette only; switch the Palette toolbar to compare with Current.
 */
export const PaletteV2: Story = {
  name: "Palette v2",
  parameters: V2_PALETTE_STORY_PARAMETERS,
  render: () => (
    <div className="flex w-[375px] flex-col gap-6">
      <TextArea label="Focused" placeholder="Placeholder" />
      <TextArea label="Default" placeholder="Placeholder" />
      <TextArea label="With value" defaultValue="Typed text" />
      <TextArea label="Error" error errorMessage="Error message" defaultValue="invalid" />
      <TextArea label="Disabled" placeholder="Placeholder" disabled />
      <TextArea label="Disabled with value" defaultValue="Typed text" disabled />
    </div>
  ),
  play: async ({ canvas }) => {
    canvas.getByLabelText("Focused").focus();
  },
};
