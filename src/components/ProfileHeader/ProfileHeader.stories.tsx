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
  globals: { palette: "v2" },
  decorators: [
    (Story) => (
      <div className="w-90.25">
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
    await expect([banner.width, Math.round(banner.height)]).toEqual([361, 101]);
    await expect([avatar.width, avatar.left - banner.left]).toEqual([80, 16]);
    await expect(Math.round(banner.bottom - avatar.top)).toBe(30);
    await expect([badge.width, badge.left - avatar.left, badge.top - avatar.top]).toEqual([
      28, 54, 54,
    ]);
    const pill = [box(action).height, Math.round(banner.right - box(action).right)];
    await expect([...pill, getComputedStyle(action).backgroundColor]).toEqual([
      28,
      8,
      "rgba(21, 21, 21, 0.698)",
    ]);
    const name = canvas.getByText("Jane Doe");
    await expect(box(name).left - avatar.right).toBe(16);
    await expect([getComputedStyle(name).fontSize, getComputedStyle(name).fontWeight]).toEqual([
      "16px",
      "600",
    ]);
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
    const inset = [
      Math.round(banner.right - addBanner.right),
      Math.round(addBanner.top - banner.top),
    ];
    await expect([addBanner.height, ...inset]).toEqual([24, 13, 13]);
    await expect(box(addAvatar.querySelector("svg") as Element).width).toBe(32);
    const token = getComputedStyle(canvas.getByTestId("profile-header-banner")).color;
    const dashes = [...canvasElement.querySelectorAll("rect, line")].map((shape) => {
      const { strokeDasharray, strokeWidth, stroke } = getComputedStyle(shape);
      return `${strokeDasharray} ${strokeWidth} ${stroke}`;
    });
    await expect(dashes).toEqual(Array(3).fill(`8px, 8px 2px ${token}`));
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
