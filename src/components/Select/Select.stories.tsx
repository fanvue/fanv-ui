import type { Meta, StoryObj } from "@storybook/react";
import { expect, fireEvent, waitFor, within } from "storybook/test";
import { Avatar } from "../Avatar/Avatar";
import { HomeIcon } from "../Icons/HomeIcon";
import { StarIcon } from "../Icons/StarIcon";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
} from "./Select";

const COUNTRIES = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "de", label: "Germany" },
];

const US_STATES = [
  { value: "AL", label: "Alabama" },
  { value: "AK", label: "Alaska" },
  { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" },
  { value: "CA", label: "California" },
  { value: "CO", label: "Colorado" },
  { value: "CT", label: "Connecticut" },
  { value: "DE", label: "Delaware" },
  { value: "FL", label: "Florida" },
  { value: "GA", label: "Georgia" },
  { value: "HI", label: "Hawaii" },
  { value: "ID", label: "Idaho" },
  { value: "IL", label: "Illinois" },
  { value: "IN", label: "Indiana" },
  { value: "IA", label: "Iowa" },
  { value: "KS", label: "Kansas" },
  { value: "KY", label: "Kentucky" },
  { value: "LA", label: "Louisiana" },
  { value: "ME", label: "Maine" },
  { value: "MD", label: "Maryland" },
  { value: "MA", label: "Massachusetts" },
  { value: "MI", label: "Michigan" },
  { value: "MN", label: "Minnesota" },
  { value: "MS", label: "Mississippi" },
  { value: "MO", label: "Missouri" },
  { value: "MT", label: "Montana" },
  { value: "NE", label: "Nebraska" },
  { value: "NV", label: "Nevada" },
  { value: "NH", label: "New Hampshire" },
  { value: "NJ", label: "New Jersey" },
  { value: "NM", label: "New Mexico" },
  { value: "NY", label: "New York" },
  { value: "NC", label: "North Carolina" },
  { value: "ND", label: "North Dakota" },
  { value: "OH", label: "Ohio" },
  { value: "OK", label: "Oklahoma" },
  { value: "OR", label: "Oregon" },
  { value: "PA", label: "Pennsylvania" },
  { value: "RI", label: "Rhode Island" },
  { value: "SC", label: "South Carolina" },
  { value: "SD", label: "South Dakota" },
  { value: "TN", label: "Tennessee" },
  { value: "TX", label: "Texas" },
  { value: "UT", label: "Utah" },
  { value: "VT", label: "Vermont" },
  { value: "VA", label: "Virginia" },
  { value: "WA", label: "Washington" },
  { value: "WV", label: "West Virginia" },
  { value: "WI", label: "Wisconsin" },
  { value: "WY", label: "Wyoming" },
];

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=1012-1377&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["48", "40", "32"],
    },
    label: { control: "text" },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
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

const DefaultContent = () => (
  <SelectContent>
    {COUNTRIES.map((c) => (
      <SelectItem key={c.value} value={c.value}>
        {c.label}
      </SelectItem>
    ))}
  </SelectContent>
);

/**
 * `surface="elevated"` for a select on a card or modal:
 * Inputs Elevated with no resting border, so the field reads against the card.
 */
export const ElevatedSurface: Story = {
  name: "Elevated surface",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
  },
  render: () => (
    <div className="flex flex-col gap-4 rounded-lg bg-surface-primary p-6">
      <Select surface="elevated" size="40" label="Placeholder" placeholder="Select a country">
        <DefaultContent />
      </Select>
      <Select surface="elevated" size="40" label="With value" defaultValue="uk">
        <DefaultContent />
      </Select>
      <Select
        surface="elevated"
        size="40"
        label="Error"
        error
        errorMessage="Error message"
        placeholder="Select a country"
      >
        <DefaultContent />
      </Select>
      <Select surface="elevated" size="40" label="Disabled" placeholder="Select a country" disabled>
        <DefaultContent />
      </Select>
    </div>
  ),
};

export const Default: Story = {
  args: {
    label: "Label",
    placeholder: "Placeholder Text",
    helperText: "Helper Text",
  },
  render: (args) => (
    <Select {...args}>
      <DefaultContent />
    </Select>
  ),
};

export const WithoutLabel: Story = {
  args: {
    "aria-label": "Country",
    placeholder: "Select a country",
  },
  render: (args) => (
    <Select {...args}>
      <DefaultContent />
    </Select>
  ),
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
    label: "Country",
    placeholder: "Select a country",
    fullWidth: true,
  },
  render: (args) => (
    <Select {...args}>
      <DefaultContent />
    </Select>
  ),
};

export const WithGroupsAndSeparator: Story = {
  args: {
    label: "Location",
    placeholder: "Select a location",
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="ca">Canada</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="uk">United Kingdom</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const WithItemIcons: Story = {
  name: "Rows with leading icons",
  decorators: [
    (Story) => (
      <div style={{ width: "375px", height: "260px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Saved place",
    placeholder: "Select a place",
    defaultOpen: true,
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        <SelectItem value="home" leadingIcon={<HomeIcon />}>
          Home
        </SelectItem>
        <SelectItem value="favourite" leadingIcon={<StarIcon />}>
          Favourite
        </SelectItem>
        <SelectItem value="disabled" leadingIcon={<StarIcon />} disabled>
          Unavailable
        </SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const FeatureRows: Story = {
  name: "Feature rows (avatar + description)",
  decorators: [
    (Story) => (
      <div style={{ width: "375px", height: "300px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Assignee",
    placeholder: "Select a person",
    defaultValue: "jane",
    defaultOpen: true,
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        <SelectItem
          value="jane"
          avatar={<Avatar size={24} fallback="JD" />}
          description="Product designer"
        >
          Jane Doe
        </SelectItem>
        <SelectItem value="alex" avatar={<Avatar size={24} fallback="AS" />} description="Engineer">
          Alex Smith
        </SelectItem>
        <SelectItem value="sam" avatar={<Avatar size={24} fallback="SB" />} description="Marketing">
          Sam Brown
        </SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const AllSizes: Story = {
  name: "All Sizes",
  render: () => (
    <div className="flex w-[375px] flex-col gap-4">
      <Select size="48" label="Size 48" placeholder="Placeholder Text">
        <DefaultContent />
      </Select>
      <Select size="40" label="Size 40" placeholder="Placeholder Text">
        <DefaultContent />
      </Select>
      <Select size="32" label="Size 32" placeholder="Placeholder Text">
        <DefaultContent />
      </Select>
    </div>
  ),
};

export const LongList: Story = {
  name: "Long List (50 items)",
  args: {
    label: "US State",
    placeholder: "Select a state",
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        {US_STATES.map((s) => (
          <SelectItem key={s.value} value={s.value}>
            {s.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};

export const Truncation: Story = {
  name: "Truncation",
  decorators: [
    (Story) => (
      <div style={{ width: "180px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Country Code",
    placeholder: "Select a country",
    defaultValue: "gb",
    fullWidth: true,
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        <SelectItem value="us">United States of America</SelectItem>
        <SelectItem value="gb">Great Britain and Northern Ireland</SelectItem>
        <SelectItem value="kr">Democratic People's Republic of Korea</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const NarrowViewport: Story = {
  name: "Narrow Viewport (scroll)",
  parameters: {
    layout: "fullscreen",
    chromatic: {
      modes: {
        "light-narrow": { theme: "light", viewport: 375 },
        "dark-narrow": { theme: "dark", viewport: 375 },
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ height: "200px", overflow: "hidden", padding: "8px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "US State",
    placeholder: "Select a state",
    defaultOpen: true,
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        {US_STATES.map((s) => (
          <SelectItem key={s.value} value={s.value}>
            {s.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};

export const AllStates: Story = {
  name: "All States",
  render: () => (
    <div className="flex w-[375px] flex-col gap-6">
      <Select label="Default" placeholder="Placeholder Text">
        <DefaultContent />
      </Select>
      <Select label="With helper" placeholder="Placeholder Text" helperText="Helper text">
        <DefaultContent />
      </Select>
      <Select
        label="Error"
        placeholder="Placeholder Text"
        error
        errorMessage="This field is required"
      >
        <DefaultContent />
      </Select>
      <Select label="Disabled" placeholder="Placeholder Text" disabled>
        <DefaultContent />
      </Select>
      <Select label="With left icon" placeholder="Placeholder Text" leftIcon={<HomeIcon />}>
        <DefaultContent />
      </Select>
    </div>
  ),
};

export const Filled: Story = {
  name: "Filled (Table Tab Actions)",
  render: () => (
    <div className="grid w-[361px] grid-cols-2 gap-2">
      <Select variant="filled" size="32" defaultValue="earnings" aria-label="Metric">
        <SelectContent>
          <SelectItem value="earnings">Earnings</SelectItem>
          <SelectItem value="payments">Payments</SelectItem>
        </SelectContent>
      </Select>
      <Select variant="filled" size="32" defaultValue="monthly" aria-label="Period">
        <SelectContent>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
          <SelectItem value="monthly">Monthly</SelectItem>
          <SelectItem value="12m">Last 12 months</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const V2Palette: Story = {
  name: "Open with a selected row (v2 palette)",
  globals: { palette: "v2" },
  decorators: [
    (Story) => (
      <div style={{ width: "375px", height: "320px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Assignee",
    placeholder: "Select a person",
    defaultValue: "jane",
    defaultOpen: true,
  },
  play: async () => {
    const resolve = (background: string) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = background;
      probe.style.color = "var(--color-content-primary-inverted)";
      document.body.appendChild(probe);
      const { backgroundColor, color } = getComputedStyle(probe);
      probe.remove();
      return { backgroundColor, color };
    };
    const selectedFill = resolve("var(--color-menu-item-selected)");
    const hoverFill = resolve("var(--color-menu-item-selected-hover)");
    const selected = within(document.body).getByRole("option", { name: /Jane Doe/ });
    // Radix focuses and highlights the selected row on open; it keeps its own fill.
    await waitFor(() => expect(selected).toHaveAttribute("data-highlighted"));
    await expect(selected).toHaveFocus();
    await expect(getComputedStyle(selected).backgroundColor).toBe(selectedFill.backgroundColor);
    await expect(getComputedStyle(selected).color).toBe(selectedFill.color);
    // Once the pointer moves in the list, the highlighted selected row takes the hover fill.
    fireEvent.pointerMove(selected);
    await waitFor(() =>
      expect(getComputedStyle(selected).backgroundColor).toBe(hoverFill.backgroundColor),
    );
    await expect(getComputedStyle(selected).color).toBe(hoverFill.color);
  },
  render: (args) => (
    <Select {...args}>
      <SelectContent>
        <SelectItem
          value="jane"
          avatar={<Avatar size={24} fallback="JD" />}
          description="Product designer"
        >
          Jane Doe
        </SelectItem>
        <SelectItem value="alex" leadingIcon={<StarIcon />}>
          Alex Smith
        </SelectItem>
        <SelectItem value="sam" avatar={<Avatar size={24} fallback="SB" />} description="Marketing">
          Sam Brown
        </SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const TriggerV2Palette: Story = {
  name: "Trigger (v2 palette)",
  globals: { palette: "v2" },
  args: {
    label: "Country",
    placeholder: "Select a country",
    helperText: "Helper Text",
  },
  render: (args) => (
    <Select {...args}>
      <DefaultContent />
    </Select>
  ),
};
