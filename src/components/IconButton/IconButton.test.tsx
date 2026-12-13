import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { HomeIcon } from "../Icons/HomeIcon";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  describe("API", () => {
    it("applies custom className", () => {
      render(<IconButton icon={<HomeIcon />} className="custom-class" />);
      const button = screen.getByTestId("icon-button");
      expect(button).toHaveClass("custom-class");
    });

    it("renders with correct button type", () => {
      render(<IconButton icon={<HomeIcon />} aria-label="Home" />);
      const button = screen.getByTestId("icon-button");
      expect(button).toHaveAttribute("type", "button");
    });

    it("forwards ref correctly", () => {
      const ref = { current: null };
      render(<IconButton ref={ref} icon={<HomeIcon />} />);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it("applies disabled attribute", () => {
      render(<IconButton icon={<HomeIcon />} disabled />);
      const button = screen.getByTestId("icon-button");
      expect(button).toBeDisabled();
    });
  });

  describe("variant styling", () => {
    it("squares the 24 size (rounded-xs) for size-driven-shape variants", () => {
      render(<IconButton icon={<HomeIcon />} variant="primary" size="24" aria-label="Home" />);
      const button = screen.getByTestId("icon-button");
      expect(button).toHaveClass("rounded-xs");
      expect(button).not.toHaveClass("rounded-full");
    });

    it("keeps larger sizes circular (rounded-full)", () => {
      render(<IconButton icon={<HomeIcon />} variant="primary" size="40" aria-label="Home" />);
      const button = screen.getByTestId("icon-button");
      expect(button).toHaveClass("rounded-full");
      expect(button).not.toHaveClass("rounded-xs");
    });

    it("gives the field variant the inputs' radius at every size, never circular", () => {
      for (const size of ["24", "40"] as const) {
        const { unmount } = render(
          <IconButton icon={<HomeIcon />} variant="field" size={size} aria-label="Download" />,
        );
        const button = screen.getByTestId("icon-button");
        expect(button).toHaveClass("rounded-sm");
        expect(button).not.toHaveClass("rounded-full");
        expect(button).not.toHaveClass("rounded-xs");
        unmount();
      }
    });

    it("gives the field variant the input surface and border", () => {
      render(<IconButton icon={<HomeIcon />} variant="field" size="40" aria-label="Download" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "bg-inputs-inputs-primary",
        "border",
        "border-border-input",
        "not-disabled:hover:border-border-input-hover",
      );
    });

    it("swaps the field variant's focus ring for a 1px selected stroke under theme-v2", () => {
      render(<IconButton icon={<HomeIcon />} variant="field" size="40" aria-label="Download" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "focus-visible:shadow-focus-ring",
        "theme-v2:focus-visible:not-disabled:border-border-selected",
        "theme-v2:focus-visible:shadow-none",
      );
    });

    it("gives the disabled field variant the disabled tokens under theme-v2", () => {
      render(
        <IconButton icon={<HomeIcon />} variant="field" size="40" aria-label="Download" disabled />,
      );
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "disabled:text-content-disabled",
        "theme-v2:disabled:bg-inputs-inputs-disabled",
        "theme-v2:disabled:border-transparent",
        "theme-v2:disabled:text-icons-disabled",
      );
    });

    it("keeps the focus ring on other variants under theme-v2", () => {
      render(
        <IconButton icon={<HomeIcon />} variant="secondary" size="40" aria-label="Download" />,
      );
      const button = screen.getByTestId("icon-button");
      expect(button).toHaveClass("focus-visible:shadow-focus-ring");
      expect(button).not.toHaveClass("theme-v2:focus-visible:shadow-none");
    });

    it("keeps bespoke variants circular at every size", () => {
      render(<IconButton icon={<HomeIcon />} variant="microphone" size="24" aria-label="Mic" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-full");
    });

    it("gives the overlay variant a translucent dark fill with a backdrop blur", () => {
      render(<IconButton icon={<HomeIcon />} variant="overlay" aria-label="Close" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "bg-buttons-overlay-default",
        "text-content-always-white",
        "backdrop-blur-sm",
      );
    });

    it("gives the overlay variant the same size-driven radius as the standard variants", () => {
      const { rerender } = render(
        <IconButton icon={<HomeIcon />} variant="overlay" size="24" aria-label="Close" />,
      );
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-xs");
      expect(screen.getByTestId("icon-button")).not.toHaveClass("rounded-full");

      rerender(<IconButton icon={<HomeIcon />} variant="overlay" size="40" aria-label="Close" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-full");
    });

    it("gives the upsell variant the upsell glow, rim highlight and disabled fallback", () => {
      render(<IconButton icon={<HomeIcon />} variant="upsell" aria-label="Unlock" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "fv-upsell",
        "fv-upsell-shine",
        "text-content-always-black",
        "disabled:bg-buttons-disabled-default",
      );
    });

    it("gives the upsell variant the same size-driven radius as the standard variants", () => {
      const { rerender } = render(
        <IconButton icon={<HomeIcon />} variant="upsell" size="24" aria-label="Unlock" />,
      );
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-xs");

      rerender(<IconButton icon={<HomeIcon />} variant="upsell" size="40" aria-label="Unlock" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-full");
    });

    it("gives a negative upsell icon button the other theme's glow", () => {
      render(<IconButton icon={<HomeIcon />} variant="upsell" negative aria-label="Unlock" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "fv-upsell",
        "fv-upsell-negative",
        "disabled:bg-buttons-disabled-negative",
      );
    });

    it("gives the tertiaryDestructive variant the tertiary error tokens and tertiary's disabled treatment", () => {
      render(<IconButton icon={<HomeIcon />} variant="tertiaryDestructive" aria-label="Delete" />);
      expect(screen.getByTestId("icon-button")).toHaveClass(
        "bg-buttons-tertiary-error-default",
        "text-buttons-tertiary-error-content",
        "not-disabled:hover:bg-buttons-tertiary-error-hover",
        "disabled:text-content-disabled",
      );
      expect(screen.getByTestId("icon-button")).not.toHaveClass("disabled:opacity-50");
    });

    it("gives the tertiaryDestructive variant the same size-driven radius as tertiary", () => {
      const { rerender } = render(
        <IconButton
          icon={<HomeIcon />}
          variant="tertiaryDestructive"
          size="24"
          aria-label="Delete"
        />,
      );
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-xs");

      rerender(
        <IconButton
          icon={<HomeIcon />}
          variant="tertiaryDestructive"
          size="40"
          aria-label="Delete"
        />,
      );
      expect(screen.getByTestId("icon-button")).toHaveClass("rounded-full");
    });

    it("applies the negative treatment on negative-aware variants", () => {
      render(<IconButton icon={<HomeIcon />} variant="primary" negative aria-label="Home" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("bg-buttons-primary-negative-default");
    });

    it("ignores negative on variants that are not negative-aware", () => {
      render(<IconButton icon={<HomeIcon />} variant="error" negative aria-label="Delete" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("bg-buttons-error-default");
    });

    it("carries a disabled: fallback so fieldset-disabled buttons are styled", () => {
      render(<IconButton icon={<HomeIcon />} variant="primary" aria-label="Home" />);
      expect(screen.getByTestId("icon-button")).toHaveClass("disabled:bg-buttons-disabled-default");
    });
  });

  describe("counter badge", () => {
    it("shows counter badge when counterShow is true for Tertiary style", () => {
      const { container } = render(
        <IconButton icon={<HomeIcon />} variant="tertiary" counterValue={12} />,
      );
      expect(container.textContent).toContain("12");
    });

    it("does not show counter badge when counterValue is 0", () => {
      const { container } = render(
        <IconButton icon={<HomeIcon />} variant="tertiary" counterValue={0} />,
      );
      // Find the badge element
      const badge = container.querySelector(".bg-brand-primary-default");
      expect(badge).not.toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(<IconButton icon={<HomeIcon />} aria-label="Home" />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("marks icon as aria-hidden", () => {
      const { container } = render(<IconButton icon={<HomeIcon />} />);
      const iconWrapper = container.querySelector('[aria-hidden="true"]');
      expect(iconWrapper).toBeInTheDocument();
    });

    it("is keyboard accessible", () => {
      render(<IconButton icon={<HomeIcon />} aria-label="Home" />);
      const button = screen.getByTestId("icon-button");
      button.focus();
      expect(button).toHaveFocus();
    });
  });

  describe("v2 palette", () => {
    it("keeps a disabled secondary icon button on its resting fill, and leaves primary on the disabled fill", () => {
      render(
        <>
          <IconButton icon={<HomeIcon />} variant="secondary" aria-label="Secondary" disabled />
          <IconButton icon={<HomeIcon />} variant="primary" aria-label="Primary" disabled />
        </>,
      );
      expect(screen.getByRole("button", { name: "Secondary" })).toHaveClass(
        "disabled:bg-buttons-disabled-default",
        "theme-v2:disabled:bg-buttons-secondary-default",
      );
      const primary = screen.getByRole("button", { name: "Primary" });
      expect(primary).toHaveClass("disabled:bg-buttons-disabled-default");
      expect(primary).not.toHaveClass("theme-v2:disabled:bg-buttons-secondary-default");
    });
  });
});
