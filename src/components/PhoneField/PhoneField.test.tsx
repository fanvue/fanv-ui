import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { PhoneField } from "./PhoneField";

describe("PhoneField", () => {
  describe("API", () => {
    it("forwards ref to the input element", () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<PhoneField aria-label="Phone" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
      expect(ref.current?.tagName.toLowerCase()).toBe("input");
    });

    it("defaults the input type to tel", () => {
      render(<PhoneField label="Phone" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("type", "tel");
    });

    it("sets 40px text in Body Small (14px) and 48px text in Body Default (16px)", () => {
      const { rerender } = render(<PhoneField label="Phone" size="40" dialCode="+39" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "typography-body-small-14px-regular",
        "autofill-body-md",
      );
      expect(screen.getByText("+39")).toHaveClass("typography-body-small-14px-regular");
      rerender(<PhoneField label="Phone" size="48" dialCode="+39" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "typography-body-default-16px-regular",
        "autofill-body-lg",
      );
      expect(screen.getByText("+39")).toHaveClass("typography-body-default-16px-regular");
    });

    it("keeps 40px text at 16px on touch screens", () => {
      render(<PhoneField label="Phone" size="40" dialCode="+39" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
        "pointer-coarse:autofill-body-lg",
      );
      expect(screen.getByText("+39")).toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
      );
    });

    it.each([
      ["32", "typography-body-small-14px-regular"],
      ["48", "typography-body-default-16px-regular"],
    ] as const)("keeps %spx text at its own size on touch screens", (size, typography) => {
      render(<PhoneField label="Phone" size={size} dialCode="+39" />);
      expect(screen.getByRole("textbox")).toHaveClass(typography);
      expect(screen.getByRole("textbox")).not.toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
      );
      expect(screen.getByText("+39")).toHaveClass(typography);
      expect(screen.getByText("+39")).not.toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
      );
    });

    it("associates the label with the input", () => {
      render(<PhoneField id="phone" label="Phone number" />);
      const input = screen.getByRole("textbox");
      const label = screen.getByText("Phone number");
      expect(label).toHaveAttribute("for", "phone");
      expect(input).toHaveAttribute("id", "phone");
    });

    it("applies fullWidth className when fullWidth is true", () => {
      const { container } = render(<PhoneField aria-label="Phone" fullWidth />);
      expect(container.querySelector('[class*="w-full"]')).toBeInTheDocument();
    });
  });

  describe("country selector", () => {
    it("renders the dial code and flag", () => {
      render(<PhoneField aria-label="Phone" dialCode="+39" flag={<span>flag</span>} />);
      expect(screen.getByText("+39")).toBeInTheDocument();
      expect(screen.getByText("flag")).toBeInTheDocument();
    });

    it("calls onCountrySelect when the country button is clicked", async () => {
      const user = userEvent.setup();
      const onCountrySelect = vi.fn();
      render(<PhoneField aria-label="Phone" onCountrySelect={onCountrySelect} />);
      await user.click(screen.getByRole("button", { name: "Select country" }));
      expect(onCountrySelect).toHaveBeenCalledTimes(1);
    });

    it("uses a custom country button label", () => {
      render(<PhoneField aria-label="Phone" countryButtonLabel="Change country" />);
      expect(screen.getByRole("button", { name: "Change country" })).toBeInTheDocument();
    });

    it("links the dial code to the input via aria-describedby", () => {
      render(<PhoneField id="phone" aria-label="Phone" dialCode="+39" />);
      const input = screen.getByRole("textbox");
      expect(input.getAttribute("aria-describedby")).toContain("phone-dial-code");
    });

    it("focuses the input when clicking the dial code or the field padding", async () => {
      const user = userEvent.setup();
      const { container } = render(<PhoneField aria-label="Phone" dialCode="+39" />);
      const input = screen.getByRole("textbox");

      await user.click(screen.getByText("+39"));
      expect(input).toHaveFocus();

      input.blur();
      const fieldContainer = container.querySelector('[class*="rounded-sm"]') as HTMLElement;
      await user.click(fieldContainer);
      expect(input).toHaveFocus();
    });

    it("does not steal focus from the country button when clicked", async () => {
      const user = userEvent.setup();
      const onCountrySelect = vi.fn();
      render(<PhoneField aria-label="Phone" onCountrySelect={onCountrySelect} />);
      const input = screen.getByRole("textbox");

      await user.click(screen.getByRole("button", { name: "Select country" }));
      expect(onCountrySelect).toHaveBeenCalledTimes(1);
      expect(input).not.toHaveFocus();
    });
  });

  describe("states", () => {
    it("shows the error message and marks the input invalid", () => {
      render(
        <PhoneField aria-label="Phone" error errorMessage="Invalid number" helperText="Helper" />,
      );
      expect(screen.getByText("Invalid number")).toBeInTheDocument();
      expect(screen.queryByText("Helper")).not.toBeInTheDocument();
      expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    });

    it("shows helper text when there is no error", () => {
      render(<PhoneField aria-label="Phone" helperText="Helper" />);
      expect(screen.getByText("Helper")).toBeInTheDocument();
    });

    it("disables both the input and the country button when disabled", () => {
      render(<PhoneField aria-label="Phone" disabled />);
      expect(screen.getByRole("textbox")).toBeDisabled();
      expect(screen.getByRole("button", { name: "Select country" })).toBeDisabled();
    });
  });

  describe("focus ring", () => {
    it("renders the focus ring via the after overlay so autofill cannot paint over it", () => {
      const { container } = render(<PhoneField aria-label="Phone" />);
      const fieldContainer = container.querySelector('[class*="has-focus-visible"]') as HTMLElement;
      expect(fieldContainer).toHaveClass(
        "after:pointer-events-none",
        "after:absolute",
        "after:inset-0",
        "after:rounded-[inherit]",
        "has-focus-visible:after:shadow-focus-ring",
      );
      expect(fieldContainer).not.toHaveClass("has-focus-visible:shadow-focus-ring");
    });

    it("swaps the focus ring for a 1px selected stroke under theme-v2", () => {
      const { container } = render(<PhoneField aria-label="Phone" />);
      const fieldContainer = container.querySelector('[class*="has-focus-visible"]') as HTMLElement;
      expect(fieldContainer).toHaveClass(
        "border-border-input",
        "hover:border-border-input-hover",
        "has-focus-visible:after:shadow-focus-ring",
        "theme-v2:has-focus-visible:border-border-selected",
        "theme-v2:has-focus-visible:after:shadow-none",
      );
    });

    it("uses the disabled tokens in place of the fade under theme-v2", () => {
      const { container } = render(<PhoneField aria-label="Phone" dialCode="+39" disabled />);
      const fieldContainer = container.querySelector('[class*="has-focus-visible"]') as HTMLElement;
      expect(fieldContainer).toHaveClass(
        "opacity-50",
        "theme-v2:opacity-100",
        "theme-v2:bg-inputs-inputs-disabled",
        "theme-v2:border-transparent",
      );
      expect(screen.getByRole("textbox")).toHaveClass(
        "theme-v2:disabled:text-content-disabled",
        "theme-v2:disabled:placeholder:text-content-disabled",
      );
      expect(screen.getByText("+39")).toHaveClass("theme-v2:text-content-disabled");
      expect(fieldContainer.querySelector("button svg")).toHaveClass(
        "theme-v2:group-disabled:text-icons-disabled",
      );
    });

    it("keeps the current focus ring on an errored field under theme-v2", () => {
      const { container } = render(<PhoneField aria-label="Phone" error />);
      const fieldContainer = container.querySelector('[class*="has-focus-visible"]') as HTMLElement;
      expect(fieldContainer).toHaveClass(
        "border-error-content",
        "has-focus-visible:after:shadow-focus-ring",
      );
      expect(fieldContainer).not.toHaveClass("theme-v2:has-focus-visible:border-border-selected");
    });
  });

  describe("accessibility", () => {
    it("warns when no accessible name is provided", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<PhoneField />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("no accessible name"));
      warn.mockRestore();
    });

    it("has no axe violations", async () => {
      const { container } = render(
        <PhoneField
          label="Phone number"
          dialCode="+39"
          flag={<span>IT</span>}
          helperText="Helper"
        />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
