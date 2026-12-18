import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { E2E_FIXTURE_PARAMETERS, SNAPSHOT_IN_GALLERY_PARAMETERS } from "../../storybook";
import { ArrowRightIcon } from "../Icons/ArrowRightIcon";
import { CrownIcon } from "../Icons/CrownIcon";
import { PlusIcon } from "../Icons/PlusIcon";
import { TrashIcon } from "../Icons/TrashIcon";
import { Pill } from "../Pill/Pill";
import { Button, type ButtonVariant } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16650-1558&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "outline",
        "link",
        "brand",
        "destructive",
        "secondaryDestructive",
        "white",
        "alwaysBlack",
        "ai",
        "tertiaryDestructive",
        "tertiaryMuted",
        "text",
      ],
    },
    size: {
      control: "select",
      options: ["48", "40", "32", "24"],
    },
    negative: { control: "boolean" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    discount: { control: "text" },
    price: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Fixtures for `e2e/button.spec.ts`, which asserts against a single button via
 * `getByTestId("button")` and so cannot target a cell inside `AllStylesV2`.
 * Their appearance is already covered there, so they do not take a snapshot.
 * Renaming or removing one of these will fail the E2E job.
 */
export const Primary: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "48", children: "Label" },
};

export const Secondary: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "secondary", size: "48", children: "Label" },
};

export const Tertiary: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "tertiary", size: "48", children: "Label" },
};

export const TertiaryMuted: Story = {
  globals: { palette: "v2" },
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-1">
      <Button variant="tertiary" size="32">
        Next
      </Button>
      <Button variant="tertiaryMuted" size="32">
        Back
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tertiary = getComputedStyle(canvas.getByRole("button", { name: "Next" }));
    const muted = getComputedStyle(canvas.getByRole("button", { name: "Back" }));
    await expect(muted.fontSize).toBe(tertiary.fontSize);
    await expect(muted.fontWeight).toBe(tertiary.fontWeight);
    await expect(muted.color).not.toBe(tertiary.color);
  },
};

export const Brand: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "brand", size: "48", children: "Label" },
};

/**
 * The `brand` variant (Figma "Upsell") at every size, then disabled: the green
 * radial fill, glowing ring and a highlight that circles the rim once. The
 * highlight holds still when the viewer prefers reduced motion; disabled drops
 * the glow.
 */
export const BrandAllSizes: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16800-1155&m=dev",
    },
  },
  render: () => (
    <div className="flex w-[361px] flex-col items-start gap-4 bg-surface-primary p-6">
      <Button variant="brand" size="48" fullWidth>
        Unlock 4 more for $12
      </Button>
      <Button variant="brand" size="40">
        Unlock for $12
      </Button>
      <Button variant="brand" size="32">
        Unlock for $12
      </Button>
      <Button variant="brand" size="24">
        Unlock
      </Button>
      <Button variant="brand" size="40" disabled>
        Unlock for $12
      </Button>
    </div>
  ),
};

/**
 * On an inverted surface, such as a dark panel on a light page, pass `negative`:
 * the brand button takes the other theme's glow, the one made for that surface.
 */
export const BrandNegative: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-4 bg-surface-primary p-6">
        <Button variant="brand" size="40">
          Unlock for $12
        </Button>
      </div>
      <div className="flex items-center gap-4 bg-surface-primary-inverted p-6">
        <Button variant="brand" size="40" negative>
          Unlock for $12
        </Button>
      </div>
    </div>
  ),
};

/** A loading `brand` button keeps the upsell look while its spinner shows. */
export const BrandLoading: Story = {
  parameters: SNAPSHOT_IN_GALLERY_PARAMETERS,
  args: { variant: "brand", size: "48", loading: true, children: "Label" },
};

export const Destructive: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "destructive", size: "48", children: "Label" },
};

const TERTIARY_DESTRUCTIVE_SIZES = ["48", "40", "32", "24"] as const;

/**
 * Figma "Tertiary Error": for destructive actions that shouldn't shout (Revoke,
 * Remove, Cancel invite, Delete the content). Use `destructive` for a big, final
 * delete. The hover row applies the variant's hover token directly so it can be
 * reviewed without a pointer.
 */
export const TertiaryDestructive: Story = {
  args: { variant: "tertiaryDestructive", children: "Revoke" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16800-1155&m=dev",
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      {(
        [
          ["default", undefined, false],
          ["hover", "bg-buttons-tertiary-error-hover", false],
          ["disabled", undefined, true],
        ] as const
      ).map(([state, className, disabled]) => (
        <div key={state} className="flex items-center gap-3">
          <span className="w-16 text-xs">{state}</span>
          {TERTIARY_DESTRUCTIVE_SIZES.map((size) => (
            <Button
              key={size}
              variant="tertiaryDestructive"
              size={size}
              leftIcon={<TrashIcon />}
              className={className}
              disabled={disabled}
            >
              Revoke
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** A destructive action that sits beside a primary button, such as "Log out all" in a dialog footer. */
export const SecondaryDestructive: Story = {
  args: { variant: "secondaryDestructive", size: "48", children: "Log out all" },
};

export const Loading: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "48", loading: true, children: "Label" },
};

export const Disabled: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "48", disabled: true, children: "Label" },
};

export const Size48: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "48", children: "Label" },
};

export const Size40: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "40", children: "Label" },
};

export const Size32: Story = {
  parameters: E2E_FIXTURE_PARAMETERS,
  args: { variant: "primary", size: "32", children: "Label" },
};

export const WithLeftIcon: Story = {
  args: {
    variant: "primary",
    size: "48",
    leftIcon: <PlusIcon />,
    children: "Add Item",
  },
};

export const WithRightIcon: Story = {
  args: {
    variant: "primary",
    size: "48",
    rightIcon: <ArrowRightIcon />,
    children: "Continue",
  },
};

export const WithBothIcons: Story = {
  args: {
    variant: "secondary",
    size: "48",
    leftIcon: <PlusIcon />,
    rightIcon: <ArrowRightIcon />,
    children: "Action",
  },
};

export const IconOnly: Story = {
  args: {
    variant: "primary",
    size: "48",
    leftIcon: <PlusIcon />,
    children: "",
    className: "w-12 px-0 justify-center",
  },
};

export const AsLink: Story = {
  args: {
    variant: "primary",
    size: "48",
    asChild: true,
    children: <a href="https://fanvue.com">Visit Fanvue</a>,
  },
};

export const WithPrice: Story = {
  args: {
    variant: "brand",
    size: "48",
    children: "Subscribe",
    price: "$9.99/month",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=11461-10108&m=dev",
    },
  },
};

export const JoinNowWithPrice: Story = {
  args: {
    variant: "brand",
    size: "48",
    children: "Join now",
    rightIcon: <CrownIcon />,
    price: "$X.XX/ month",
  },
  parameters: {
    backgrounds: { default: "dark" },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=11461-10108&m=dev",
    },
  },
};

export const WithDiscountAndPrice: Story = {
  args: {
    variant: "brand",
    size: "48",
    children: "Subscribe",
    discount: "$19.99/month",
    price: "$9.99/month",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=11461-10108&m=dev",
    },
  },
};

export const WithPillAllSizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Button variant="secondary" size="48">
        Register as a Manager
        <Pill variant="beta" className="shrink-0">
          Beta
        </Pill>
      </Button>
      <Button variant="secondary" size="40">
        Register as a Manager
        <Pill variant="beta" className="shrink-0">
          Beta
        </Pill>
      </Button>
      <Button variant="secondary" size="32">
        Register as a Manager
        <Pill variant="beta" className="shrink-0">
          Beta
        </Pill>
      </Button>
    </div>
  ),
};

export const WithPillAsRightIcon: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Button variant="secondary" size="48" rightIcon={<Pill variant="beta">Beta</Pill>}>
        Register as a Manager
      </Button>
      <Button variant="tertiary" size="40" rightIcon={<Pill variant="beta">Beta</Pill>}>
        Become a Manager
      </Button>
    </div>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4" style={{ width: 200 }}>
      <Button variant="brand" size="48" fullWidth>
        Join now Nkr289.50 Nkr101.36/month
      </Button>
      <Button variant="primary" size="40" fullWidth>
        This is a very long button label that should truncate
      </Button>
      <Button variant="secondary" size="32" fullWidth leftIcon={<PlusIcon />}>
        Truncated with icon
      </Button>
      <Button variant="brand" size="48" fullWidth price="$9.99/mo" discount="$19.99">
        Subscribe now
      </Button>
    </div>
  ),
};

const NEGATIVE_AWARE_VARIANTS_LIST: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "outline",
];

const STANDALONE_VARIANTS_LIST: ButtonVariant[] = [
  "brand",
  "destructive",
  "secondaryDestructive",
  "ai",
  "white",
  "alwaysBlack",
  "link",
  "tertiaryDestructive",
  "tertiaryMuted",
  "text",
];

const renderMatrixRow = (variant: ButtonVariant, negative: boolean) => (
  <div key={`${variant}-${negative}`} className="flex items-center gap-3">
    <span className="w-32 text-xs">{`${variant}${negative ? " (negative)" : ""}`}</span>
    <Button variant={variant} size="48" negative={negative}>
      Label
    </Button>
    <Button variant={variant} size="48" negative={negative} disabled>
      Label
    </Button>
    <Button variant={variant} size="48" negative={negative} loading>
      Label
    </Button>
    <Button variant={variant} size="40" negative={negative}>
      Label
    </Button>
    <Button variant={variant} size="32" negative={negative}>
      Label
    </Button>
    <Button variant={variant} size="24" negative={negative}>
      Label
    </Button>
  </div>
);

export const AllStylesV2: Story = {
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16650-1558&m=dev",
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="typography-header-heading-xs mb-3">
          Default surface — default, disabled, loading, then sizes 40 / 32 / 24
        </h3>
        <div className="flex flex-col gap-2">
          {NEGATIVE_AWARE_VARIANTS_LIST.map((v) => renderMatrixRow(v, false))}
          {STANDALONE_VARIANTS_LIST.map((v) => renderMatrixRow(v, false))}
        </div>
      </div>
      <div className="rounded-md bg-surface-primary-inverted p-4">
        <h3 className="typography-header-heading-xs mb-3 text-content-primary-inverted">
          Negative on dark surface
        </h3>
        <div className="flex flex-col gap-2">
          {NEGATIVE_AWARE_VARIANTS_LIST.map((v) => renderMatrixRow(v, true))}
        </div>
      </div>
    </div>
  ),
};
