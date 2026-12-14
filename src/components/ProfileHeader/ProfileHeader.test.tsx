import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { ProfileHeader } from "./ProfileHeader";

const filled = {
  name: "Jane Doe",
  handle: "jane_doe",
  avatarSrc: "https://example.com/avatar.jpg",
  avatarAlt: "Jane Doe",
  bannerSrc: "https://example.com/banner.jpg",
};

describe("ProfileHeader", () => {
  describe("API", () => {
    it("renders no buttons without edit handlers", () => {
      render(<ProfileHeader {...filled} />);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.getByRole("img", { name: "Jane Doe" })).toHaveAttribute(
        "src",
        filled.avatarSrc,
      );
    });

    it("offers add actions for an empty picture and banner", async () => {
      const onEditAvatar = vi.fn();
      const onEditBanner = vi.fn();
      render(
        <ProfileHeader name="Jane Doe" onEditAvatar={onEditAvatar} onEditBanner={onEditBanner} />,
      );
      await userEvent.click(screen.getByRole("button", { name: "Add profile picture" }));
      await userEvent.click(screen.getByRole("button", { name: "Add banner" }));
      expect(onEditAvatar).toHaveBeenCalledOnce();
      expect(onEditBanner).toHaveBeenCalledOnce();
      expect(screen.queryByTestId("profile-header-edit-badge")).not.toBeInTheDocument();
    });

    it("offers edit actions for a filled picture and banner from the keyboard", async () => {
      const onEditAvatar = vi.fn();
      const onEditBanner = vi.fn();
      render(<ProfileHeader {...filled} onEditAvatar={onEditAvatar} onEditBanner={onEditBanner} />);
      await userEvent.tab();
      expect(screen.getByRole("button", { name: "Edit banner" })).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await userEvent.tab();
      expect(screen.getByRole("button", { name: "Edit profile picture" })).toHaveFocus();
      await userEvent.keyboard(" ");
      expect(onEditBanner).toHaveBeenCalledOnce();
      expect(onEditAvatar).toHaveBeenCalledOnce();
      expect(screen.getByTestId("profile-header-edit-badge")).toBeInTheDocument();
    });

    it("prefixes the handle with @", () => {
      render(<ProfileHeader {...filled} />);
      expect(screen.getByText("@jane_doe")).toBeInTheDocument();
    });

    it("uses custom labels", () => {
      render(
        <ProfileHeader
          {...filled}
          onEditAvatar={vi.fn()}
          onEditBanner={vi.fn()}
          avatarLabel="Change photo"
          bannerLabel="Refine banner"
        />,
      );
      expect(screen.getByRole("button", { name: "Change photo" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Refine banner" })).toBeInTheDocument();
    });

    it("forwards ref, className and attributes to the root", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<ProfileHeader ref={ref} {...filled} className="custom" id="header" />);
      expect(ref.current).toHaveClass("custom");
      expect(ref.current).toHaveAttribute("id", "header");
    });
  });

  describe("accessibility", () => {
    it("has no axe violations when empty and editable", async () => {
      const { container } = render(
        <ProfileHeader name="Jane Doe" onEditAvatar={vi.fn()} onEditBanner={vi.fn()} />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no axe violations when filled and editable", async () => {
      const { container } = render(
        <ProfileHeader {...filled} onEditAvatar={vi.fn()} onEditBanner={vi.fn()} />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
