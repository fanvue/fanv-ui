import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { FavouriteButton } from "./FavouriteButton";

const meta = {
  title: "Components/FavouriteButton",
  component: FavouriteButton,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=23873-3606&m=dev",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    favourited: { control: "boolean" },
    size: { control: "select", options: ["32", "40"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof FavouriteButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotFavourited: Story = {
  args: { favourited: false, "aria-label": "Favourite" },
};

export const Favourited: Story = {
  args: { favourited: true, "aria-label": "Favourite" },
};

export const Size40: Story = {
  args: { favourited: true, size: "40", "aria-label": "Favourite" },
};

export const Disabled: Story = {
  args: { favourited: true, disabled: true, "aria-label": "Favourite" },
};

export const Interactive: Story = {
  args: { favourited: false, "aria-label": "Favourite" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Favourite" });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
  render: (args) => {
    const [favourited, setFavourited] = useState(args.favourited);
    return (
      <FavouriteButton
        {...args}
        favourited={favourited}
        onClick={() => setFavourited((value) => !value)}
      />
    );
  },
};
