import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, waitFor, within } from "storybook/test";
import { ProfileHeader } from "./ProfileHeader";

const meta = {
  title: "Components/ProfileHeader",
  component: ProfileHeader,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/VHEiyE3pDbhjnh90V8eTW1/?node-id=11112-5861",
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[361px]">
        <Story />
      </div>
    ),
  ],
  args: {
    name: "Jane Doe",
    handle: "jane_doe",
    avatarAlt: "Jane Doe",
  },
} satisfies Meta<typeof ProfileHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const avatarSrc =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop";
const bannerSrc =
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=722&h=202&fit=crop";

const box = (element: Element) => element.getBoundingClientRect();

export const Editable: Story = {
  args: { avatarSrc, bannerSrc, onEditAvatar: fn(), onEditBanner: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = box(canvas.getByTestId("profile-header-banner"));
    const avatar = box(canvas.getByRole("button", { name: "Edit profile picture" }));
    const badge = box(canvas.getByTestId("profile-header-edit-badge"));
    const action = canvas.getByRole("button", { name: "Edit banner" });
    await expect(banner.width).toBe(361);
    await expect(Math.round(banner.height)).toBe(101);
    await expect([avatar.width, avatar.height]).toEqual([80, 80]);
    await expect(avatar.left - banner.left).toBe(16);
    await expect(Math.round(banner.bottom - avatar.top)).toBe(30);
    await expect([badge.width, badge.left - avatar.left, badge.top - avatar.top]).toEqual([
      28, 54, 54,
    ]);
    await expect(box(action).height).toBe(28);
    await expect(Math.round(banner.right - box(action).right)).toBe(8);
    const name = canvas.getByText("Jane Doe");
    await expect(box(name).left - avatar.right).toBe(16);
    await expect(getComputedStyle(name).fontSize).toBe("16px");
    await expect(getComputedStyle(name).fontWeight).toBe("600");
    await expect(getComputedStyle(canvas.getByText("@jane_doe")).fontSize).toBe("14px");
  },
};

export const Empty: Story = {
  args: { onEditAvatar: fn(), onEditBanner: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = box(canvas.getByTestId("profile-header-banner"));
    const addBanner = box(canvas.getByRole("button", { name: "Add banner" }));
    const addAvatar = canvas.getByRole("button", { name: "Add profile picture" });
    await expect(addBanner.height).toBe(24);
    await expect(Math.round(banner.right - addBanner.right)).toBe(13);
    await expect(Math.round(addBanner.top - banner.top)).toBe(13);
    await expect(box(addAvatar.querySelector("svg") as Element).width).toBe(32);
    await expect(getComputedStyle(addAvatar.firstElementChild as Element).borderStyle).toBe(
      "dashed",
    );
  },
};

export const RefineBanner: Story = {
  name: "Custom banner label",
  args: {
    avatarSrc,
    bannerSrc,
    onEditAvatar: fn(),
    onEditBanner: fn(),
    bannerLabel: "Refine banner",
  },
};

export const ReadOnly: Story = {
  args: { avatarSrc, bannerSrc },
  play: async ({ canvasElement }) => {
    await within(canvasElement).findByRole("img", { name: "Jane Doe" });
    const picture = canvasElement.querySelector("[data-testid=avatar]") as Element;
    const { left, top, width } = box(picture);
    await expect(picture.contains(document.elementFromPoint(left + width / 2, top + 4))).toBe(true);
  },
};

export const BrokenPicture: Story = {
  args: { avatarSrc: "https://example.com/missing.jpg", onEditAvatar: fn() },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Edit profile picture" });
    await waitFor(() => expect(button.querySelector("img")).toBeNull());
    await expect(button.querySelector("[data-testid=avatar]")).not.toBeNull();
  },
};
