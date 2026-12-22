import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { TextArea } from "./TextArea";

describe("TextArea", () => {
  describe("API", () => {
    it("applies custom className", () => {
      const { container } = render(<TextArea label="Test" className="custom" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass("custom");
    });

    it("renders label when provided", () => {
      render(<TextArea label="Description" />);
      expect(screen.getByText("Description")).toBeInTheDocument();
    });

    it("renders helper text when provided", () => {
      render(<TextArea label="Test" helperText="Helper text" />);
      expect(screen.getByText("Helper text")).toBeInTheDocument();
    });

    it("renders error message instead of helper text when error is true", () => {
      render(<TextArea label="Test" helperText="Helper text" error errorMessage="Error message" />);
      expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
      expect(screen.getByText("Error message")).toBeInTheDocument();
    });

    it("applies fullWidth className when fullWidth is true", () => {
      const { container } = render(<TextArea label="Test" fullWidth />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass("w-full");
    });

    it("forwards ref to textarea element", () => {
      const ref = vi.fn();
      render(<TextArea label="Test" ref={ref} />);
      expect(ref).toHaveBeenCalledWith(expect.any(HTMLTextAreaElement));
    });

    it("applies disabled attribute", () => {
      render(<TextArea label="Test" disabled />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toBeDisabled();
    });

    it("applies custom id", () => {
      render(<TextArea label="Test" id="custom-id" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("id", "custom-id");
    });

    it("generates unique id when not provided", () => {
      render(
        <>
          <TextArea label="First" />
          <TextArea label="Second" />
        </>,
      );
      const textareas = screen.getAllByRole("textbox");
      expect(textareas[0]?.id).toBeTruthy();
      expect(textareas[1]?.id).toBeTruthy();
      expect(textareas[0]?.id).not.toBe(textareas[1]?.id);
    });

    it("links label to textarea via htmlFor", () => {
      render(<TextArea label="Test" />);
      const label = screen.getByText("Test");
      const textarea = screen.getByRole("textbox");
      expect(label).toHaveAttribute("for", textarea.id);
    });

    it("links helper text via aria-describedby", () => {
      render(<TextArea label="Test" helperText="Helper" />);
      const textarea = screen.getByRole("textbox");
      const helperText = screen.getByText("Helper");
      expect(textarea).toHaveAttribute("aria-describedby", helperText.id);
    });

    it("sets aria-invalid when error is true", () => {
      render(<TextArea label="Test" error />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("aria-invalid", "true");
    });
  });

  describe("validated state", () => {
    it("shows validation icon when validated is true", () => {
      const { container } = render(<TextArea label="Test" validated defaultValue="Valid text" />);
      const icon = container.querySelector(".text-success-content");
      expect(icon).toBeInTheDocument();
    });

    it("does not show validation icon when validated is false", () => {
      const { container } = render(<TextArea label="Test" defaultValue="Text" />);
      const icon = container.querySelector(".text-success-content");
      expect(icon).not.toBeInTheDocument();
    });

    it("hides validation icon when clear button is visible", () => {
      const { container } = render(
        <TextArea label="Test" validated showClearButton value="Text" />,
      );
      const validationIcon = container.querySelector(".text-success-content");
      const clearButton = screen.getByLabelText("Clear text");
      expect(clearButton).toBeInTheDocument();
      expect(validationIcon).not.toBeInTheDocument();
    });
  });

  describe("clear button", () => {
    it("does not show clear button by default", () => {
      render(<TextArea label="Test" value="Some text" />);
      expect(screen.queryByLabelText("Clear text")).not.toBeInTheDocument();
    });

    it("shows clear button when showClearButton is true and has value", () => {
      render(<TextArea label="Test" showClearButton value="Some text" />);
      expect(screen.getByLabelText("Clear text")).toBeInTheDocument();
    });

    it("does not show clear button when value is empty", () => {
      render(<TextArea label="Test" showClearButton value="" />);
      expect(screen.queryByLabelText("Clear text")).not.toBeInTheDocument();
    });

    it("does not show clear button when disabled", () => {
      render(<TextArea label="Test" showClearButton value="Text" disabled />);
      expect(screen.queryByLabelText("Clear text")).not.toBeInTheDocument();
    });

    it("calls onClear when clear button is clicked", async () => {
      const user = userEvent.setup();
      const onClear = vi.fn();
      render(<TextArea label="Test" showClearButton value="Text" onClear={onClear} />);

      const clearButton = screen.getByLabelText("Clear text");
      await user.click(clearButton);

      expect(onClear).toHaveBeenCalledTimes(1);
    });

    it("calls onChange with empty value when clear button is clicked", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<TextArea label="Test" showClearButton value="Text" onChange={onChange} />);

      const clearButton = screen.getByLabelText("Clear text");
      await user.click(clearButton);

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          target: expect.objectContaining({ value: "" }),
        }),
      );
    });
  });

  describe("size variants", () => {
    it('applies correct classes for size="48"', () => {
      render(<TextArea label="Test" size="48" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("py-3");
    });

    it('applies correct classes for size="40"', () => {
      render(<TextArea label="Test" size="40" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("py-4");
    });

    it("sets 40px text in Body Small (14px) and 48px text in Body Default (16px)", () => {
      const { rerender } = render(<TextArea label="Test" size="40" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "typography-body-small-14px-regular",
        "autofill-body-md",
      );
      rerender(<TextArea label="Test" size="48" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "typography-body-default-16px-regular",
        "autofill-body-lg",
      );
    });

    it("keeps 40px text at 16px on touch screens", () => {
      render(<TextArea label="Test" size="40" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
        "pointer-coarse:autofill-body-lg",
      );
    });

    it.each([
      ["32", "typography-body-small-14px-regular"],
      ["48", "typography-body-default-16px-regular"],
    ] as const)("keeps %spx text at its own size on touch screens", (size, typography) => {
      render(<TextArea label="Test" size={size} />);
      expect(screen.getByRole("textbox")).toHaveClass(typography);
      expect(screen.getByRole("textbox")).not.toHaveClass(
        "pointer-coarse:typography-body-default-16px-regular",
      );
    });

    it('applies correct classes for size="32"', () => {
      render(<TextArea label="Test" size="32" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("py-2");
    });
  });

  describe("bare variant", () => {
    it("drops the field's border, fill and minimum height", () => {
      render(<TextArea aria-label="Caption" size="40" variant="bare" />);
      const box = screen.getByRole("textbox").parentElement;
      expect(box).toHaveClass("relative");
      for (const fieldClass of [
        "border",
        "border-border-input",
        "bg-inputs-inputs-primary",
        "rounded-sm",
        "min-h-10",
      ]) {
        expect(box).not.toHaveClass(fieldClass);
      }
    });

    it("pads the text 16px at the top and sides only, with no minimum height", () => {
      render(<TextArea aria-label="Caption" size="40" variant="bare" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("block", "px-4", "pt-4", "pb-0");
      expect(textarea).not.toHaveClass("min-h-[80px]");
    });

    it("keeps the size's typography", () => {
      render(<TextArea aria-label="Caption" size="40" variant="bare" />);
      expect(screen.getByRole("textbox")).toHaveClass(
        "typography-body-small-14px-regular",
        "pointer-coarse:typography-body-default-16px-regular",
      );
    });

    it("caps maxRows with the top padding only", () => {
      render(<TextArea aria-label="Caption" size="40" variant="bare" maxRows={4} />);
      expect(screen.getByRole("textbox")).toHaveStyle({ maxHeight: "calc(4lh + 16px)" });
    });

    it.each([
      "48",
      "40",
      "32",
    ] as const)("leaves the size's vertical padding out at %spx", (size) => {
      render(<TextArea aria-label="Caption" size={size} variant="bare" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("pt-4", "pb-0");
      for (const padding of ["py-2", "py-3", "py-4"]) {
        expect(textarea).not.toHaveClass(padding);
      }
    });

    it.each([
      "48",
      "40",
      "32",
    ] as const)("puts the clear button on the text's 16px inset at %spx, with room for it", (size) => {
      render(
        <TextArea aria-label="Caption" size={size} variant="bare" showClearButton value="hi" />,
      );
      expect(screen.getByRole("button", { name: "Clear text" })).toHaveClass("right-4", "top-4");
      expect(screen.getByRole("textbox")).toHaveClass("pr-11");
    });

    it.each([
      "48",
      "40",
      "32",
    ] as const)("puts the validated icon on the text's 16px inset at %spx", (size) => {
      const { container } = render(
        <TextArea aria-label="Caption" size={size} variant="bare" validated defaultValue="hi" />,
      );
      const icon = container.querySelector(".text-success-content")?.parentElement;
      expect(icon).toHaveClass("right-4", "top-4");
    });

    it("insets the label and helper text with the text", () => {
      render(<TextArea label="Caption" helperText="Up to 4 lines" variant="bare" />);
      expect(screen.getByText("Caption")).toHaveClass("px-4", "pt-4", "pb-0");
      expect(screen.getByText("Caption")).not.toHaveClass("pb-2");
      expect(screen.getByText("Up to 4 lines")).toHaveClass("px-4");
    });

    it("marks an invalid field on the textarea for the consumer's box, with the error inset", () => {
      render(<TextArea aria-label="Caption" variant="bare" error errorMessage="Too long" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("aria-invalid", "true");
      expect(textarea.parentElement).not.toHaveClass("border-error-content");
      expect(screen.getByText("Too long")).toHaveClass("px-4", "text-error-content");
    });

    it("disables the textarea itself, for the consumer's box to match", () => {
      render(<TextArea aria-label="Caption" variant="bare" disabled />);
      expect(screen.getByRole("textbox")).toBeDisabled();
    });

    it("leaves the disabled fade to the consumer's box, so the text isn't dimmed twice", () => {
      render(<TextArea aria-label="Caption" variant="bare" disabled />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toBeDisabled();
      expect(textarea.parentElement).toHaveClass("relative");
      expect(textarea.parentElement).not.toHaveClass("opacity-50");
    });

    it("has no accessibility violations with a label, helper text and clear button", async () => {
      const { container } = render(
        <TextArea
          label="Caption"
          helperText="Up to 4 lines"
          variant="bare"
          showClearButton
          value="hi"
          onChange={() => {}}
        />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with an error", async () => {
      const { container } = render(
        <TextArea aria-label="Caption" variant="bare" error errorMessage="Too long" />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("keeps the bordered field by default", () => {
      render(<TextArea aria-label="Caption" size="40" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea.parentElement).toHaveClass("border", "bg-inputs-inputs-primary", "min-h-10");
      expect(textarea).toHaveClass("py-4", "min-h-[80px]");
    });
  });

  describe("resizable", () => {
    it("applies resize-none class by default", () => {
      render(<TextArea label="Test" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("resize-none");
    });

    it("applies resize-none when resizable is false", () => {
      render(<TextArea label="Test" resizable={false} />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("resize-none");
      expect(textarea).not.toHaveClass("resize-y");
    });

    it("applies resize-y when resizable is true", () => {
      render(<TextArea label="Test" resizable={true} />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("resize-y");
      expect(textarea).not.toHaveClass("resize-none");
    });
  });

  describe("rows props", () => {
    it("applies minRows as rows attribute", () => {
      render(<TextArea label="Test" minRows={5} />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("rows", "5");
    });

    it("does not apply rows attribute when minRows is not provided", () => {
      render(<TextArea label="Test" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).not.toHaveAttribute("rows");
    });

    it("applies maxHeight style when maxRows is provided", () => {
      render(<TextArea label="Test" maxRows={10} size="48" />);
      const textarea = screen.getByRole("textbox");
      // size 48: line-height 24px * 10 rows + padding 12px * 2 = 264px
      expect(textarea).toHaveAttribute("style", "max-height: calc(10lh + 24px);");
    });

    it("calculates maxHeight correctly for size 40", () => {
      render(<TextArea label="Test" maxRows={8} size="40" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("style", "max-height: calc(8lh + 32px);");
    });

    it("calculates maxHeight correctly for size 32", () => {
      render(<TextArea label="Test" maxRows={6} size="32" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("style", "max-height: calc(6lh + 16px);");
    });

    it("does not apply style when maxRows is not provided", () => {
      render(<TextArea label="Test" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).not.toHaveAttribute("style");
    });

    it("removes default min-height when minRows is provided", () => {
      render(<TextArea label="Test" minRows={3} />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).not.toHaveClass("min-h-[80px]");
    });

    it("keeps default min-height when minRows is not provided", () => {
      render(<TextArea label="Test" />);
      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveClass("min-h-[80px]");
    });
  });

  describe("focus ring", () => {
    it("renders the focus ring via the after overlay so autofill cannot paint over it", () => {
      const { container } = render(<TextArea label="Test" />);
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
      const { container } = render(<TextArea label="Test" />);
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
      const { container } = render(<TextArea label="Test" disabled />);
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
    });

    it("keeps the current focus ring on an errored field under theme-v2", () => {
      const { container } = render(<TextArea label="Test" error />);
      const fieldContainer = container.querySelector('[class*="has-focus-visible"]') as HTMLElement;
      expect(fieldContainer).toHaveClass(
        "border-error-content",
        "has-focus-visible:after:shadow-focus-ring",
      );
      expect(fieldContainer).not.toHaveClass("theme-v2:has-focus-visible:border-border-selected");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(<TextArea label="Description" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with error", async () => {
      const { container } = render(<TextArea label="Description" error errorMessage="Required" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with clear button", async () => {
      const { container } = render(<TextArea label="Description" showClearButton value="Text" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it("warns in development when no accessible name is provided", () => {
      const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<TextArea />);
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("TextArea: no accessible name provided"),
      );
      consoleSpy.mockRestore();
    });

    it("does not warn when label is provided", () => {
      const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<TextArea label="Test" />);
      expect(consoleSpy).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("does not warn when aria-label is provided", () => {
      const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(<TextArea aria-label="Test" />);
      expect(consoleSpy).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });
});
