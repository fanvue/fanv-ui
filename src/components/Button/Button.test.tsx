import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Button, type ButtonVariant } from "./Button";

describe("Button", () => {
  describe("API", () => {
    it("applies custom className", () => {
      render(<Button className="custom-class">Custom</Button>);
      const button = screen.getByRole("button", { name: "Custom" });
      expect(button).toHaveClass("custom-class");
    });

    it("renders as a Slot when asChild is true", () => {
      render(
        <Button asChild>
          <a href="/test">Link Button</a>
        </Button>,
      );
      const link = screen.getByRole("link", { name: /Link Button/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/test");
    });

    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Button</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it("disables button when loading is true", () => {
      render(<Button loading>Loading</Button>);
      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("preserves accessible name when loading", () => {
      render(<Button loading>Submit</Button>);
      const button = screen.getByRole("button", { name: "Submit" });
      expect(button).toHaveAttribute("aria-busy", "true");
    });

    it("disables button when disabled prop is true", () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("shows loading spinner when loading is true", () => {
      const { container } = render(<Button loading>Loading</Button>);
      const spinner = container.querySelector("svg");
      expect(spinner).toBeInTheDocument();
    });

    it("keeps base variant styles while loading", () => {
      render(
        <Button variant="brand" loading>
          Loading
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Loading" });
      expect(button).toBeDisabled();
      expect(button).toHaveClass("bg-buttons-brand-default", "text-content-always-black");
      expect(button).not.toHaveClass("bg-buttons-disabled-default");
    });

    it("squares the 24 size with 12px text and keeps larger sizes a pill", () => {
      const { rerender } = render(<Button size="24">Label</Button>);
      expect(screen.getByRole("button", { name: "Label" })).toHaveClass(
        "rounded-xs",
        "typography-description-12px-semibold",
      );
      expect(screen.getByRole("button", { name: "Label" })).not.toHaveClass("rounded-full");

      rerender(<Button size="32">Label</Button>);
      expect(screen.getByRole("button", { name: "Label" })).toHaveClass("rounded-full");
    });

    it("gives secondaryDestructive the error surface fill, error label and a deeper hover", () => {
      const { rerender } = render(<Button variant="secondaryDestructive">Log out all</Button>);
      const button = screen.getByRole("button", { name: "Log out all" });
      expect(button).toHaveClass(
        "bg-buttons-secondary-error-default",
        "text-buttons-secondary-error-content",
        "hover:bg-buttons-secondary-error-hover",
      );

      rerender(
        <Button variant="secondaryDestructive" disabled>
          Log out all
        </Button>,
      );
      expect(screen.getByRole("button", { name: "Log out all" })).toHaveClass(
        "bg-buttons-disabled-default",
        "text-content-disabled",
      );
    });

    it("applies disabled styles when disabled", () => {
      render(
        <Button variant="brand" disabled>
          Disabled
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Disabled" });
      expect(button).toHaveClass("bg-buttons-disabled-default", "text-content-disabled");
      expect(button).not.toHaveClass("fv-upsell");
      expect(button).not.toHaveClass("fv-upsell-shine");
    });

    it("gives the brand variant the upsell glow, rim highlight and hover fill", () => {
      render(<Button variant="brand">Unlock</Button>);
      expect(screen.getByRole("button", { name: "Unlock" })).toHaveClass(
        "fv-upsell",
        "fv-upsell-shine",
        "text-content-always-black",
        "hover:[--fv-upsell-end:var(--color-buttons-brand-hover)]",
      );
    });

    it("gives a negative brand button the other theme's glow, keeping the upsell look", () => {
      render(
        <>
          <Button variant="brand">Unlock</Button>
          <Button variant="brand" negative>
            Unlock negative
          </Button>
        </>,
      );
      expect(screen.getByRole("button", { name: "Unlock" })).not.toHaveClass("fv-upsell-negative");
      expect(screen.getByRole("button", { name: "Unlock negative" })).toHaveClass(
        "fv-upsell",
        "fv-upsell-shine",
        "fv-upsell-negative",
      );
    });

    it("keeps the upsell glow off other variants", () => {
      render(<Button variant="primary">Continue</Button>);
      const button = screen.getByRole("button", { name: "Continue" });
      expect(button).toHaveClass("bg-buttons-primary-default");
      expect(button).not.toHaveClass("fv-upsell");
    });

    it("hides icons when loading is true", () => {
      render(
        <Button
          loading
          leftIcon={<span data-testid="left-icon">L</span>}
          rightIcon={<span data-testid="right-icon">R</span>}
        >
          Loading
        </Button>,
      );
      expect(screen.queryByTestId("left-icon")).not.toBeInTheDocument();
      expect(screen.queryByTestId("right-icon")).not.toBeInTheDocument();
    });

    it("marks icon elements as aria-hidden", () => {
      const { container } = render(
        <Button leftIcon={<span>icon</span>} rightIcon={<span>icon</span>}>
          Button
        </Button>,
      );
      const hiddenElements = container.querySelectorAll('[aria-hidden="true"]');
      expect(hiddenElements.length).toBeGreaterThanOrEqual(2);
    });

    it("reduces left padding when a left icon is present", () => {
      render(
        <Button size="48" leftIcon={<span>icon</span>}>
          Add
        </Button>,
      );
      expect(screen.getByRole("button", { name: "Add" })).toHaveClass("pl-5");
    });

    it("reduces right padding when a right icon is present", () => {
      render(
        <Button size="48" rightIcon={<span>icon</span>}>
          Continue
        </Button>,
      );
      expect(screen.getByRole("button", { name: "Continue" })).toHaveClass("pr-5");
    });

    it("reduces both side paddings when both icons are present", () => {
      render(
        <Button size="48" leftIcon={<span>left</span>} rightIcon={<span>right</span>}>
          Action
        </Button>,
      );
      expect(screen.getByRole("button", { name: "Action" })).toHaveClass("pl-5", "pr-5");
    });

    it("keeps the full side padding on an AI button despite its leading icon", () => {
      render(
        <Button variant="ai" size="32">
          Generate
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Generate" });
      expect(button).toHaveClass("px-3");
      expect(button).not.toHaveClass("pl-2");
    });

    it("keeps the full side padding on an AI button with a custom leading icon", () => {
      render(
        <Button variant="ai" size="40" leftIcon={<svg data-testid="custom-icon" />}>
          Generate
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Generate" });
      expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
      expect(button).toHaveClass("px-4");
      expect(button).not.toHaveClass("pl-3");
    });

    it("keeps the full side padding on both sides of an AI button with a trailing icon", () => {
      render(
        <Button variant="ai" size="40" rightIcon={<svg data-testid="trailing-icon" />}>
          Generate
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Generate" });
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
      expect(button).toHaveClass("px-4");
      expect(button).not.toHaveClass("pl-3");
      expect(button).not.toHaveClass("pr-3");
    });

    it("pads an icon-only AI button evenly on both sides", () => {
      render(<Button variant="ai" size="40" aria-label="Generate" />);
      const button = screen.getByRole("button", { name: "Generate" });
      expect(button).toHaveClass("px-4");
      expect(button).not.toHaveClass("pl-3");
      expect(button).not.toHaveClass("pr-3");
    });

    it("uses the AI stroke tokens for the AI border", () => {
      render(<Button variant="ai">Generate</Button>);
      const button = screen.getByRole("button", { name: "Generate" });
      expect(button).toHaveClass("border-transparent");
      expect(button.className).toContain(
        "linear-gradient(90deg,var(--color-buttons-ai-stroke-end)_0%,var(--color-buttons-ai-stroke-start)_50%,var(--color-buttons-ai-stroke-end)_100%)",
      );
      expect(button.className).toContain(
        "hover:[background-image:linear-gradient(var(--color-buttons-ai-hover),var(--color-buttons-ai-hover)),linear-gradient(90deg,var(--color-buttons-ai-stroke-end)_0%,var(--color-buttons-ai-stroke-start)_50%,var(--color-buttons-ai-stroke-end)_100%)]",
      );
      expect(button.className).not.toContain("50deg");
      expect(button).not.toHaveClass("shadow-ai-button-glow");
    });

    it("renders discount with strikethrough and price next to button when provided", () => {
      render(
        <Button discount="$19.99" price="$9.99">
          Subscribe
        </Button>,
      );
      expect(screen.getByText("$19.99")).toHaveClass("line-through");
      expect(screen.getByText("$9.99")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Subscribe" })).toBeInTheDocument();
    });

    it("renders only price when discount is not provided", () => {
      render(<Button price="$9.99">Subscribe</Button>);
      expect(screen.getByText("$9.99")).toBeInTheDocument();
      expect(screen.queryByText("$19.99")).not.toBeInTheDocument();
    });

    it("does not nest interactive elements when asChild + loading", () => {
      const { container } = render(
        <Button asChild loading>
          <a href="/test">Link Button</a>
        </Button>,
      );
      const link = container.querySelector("a");
      expect(link).toBeInTheDocument();
      // Should NOT contain a nested sr-only span wrapping the <a>
      expect(container.querySelector(".sr-only")).not.toBeInTheDocument();
      // Should contain the spinner
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("preserves element type and accessible name when asChild + loading", () => {
      render(
        <Button asChild loading>
          <a href="/test">Link Button</a>
        </Button>,
      );
      const link = screen.getByRole("link", { name: "Link Button" });
      expect(link).toHaveAttribute("href", "/test");
      expect(link).toHaveAttribute("aria-busy", "true");
      expect(link).toHaveAttribute("aria-label", "Link Button");
    });

    it("sets aria-disabled when asChild + loading", () => {
      render(
        <Button asChild loading>
          <a href="/test">Link Button</a>
        </Button>,
      );
      const link = screen.getByRole("link", { name: "Link Button" });
      expect(link).toHaveAttribute("aria-disabled", "true");
    });
  });

  describe("tertiaryMuted variant", () => {
    it.each([
      ["48", "typography-body-default-16px-regular"],
      ["40", "typography-body-default-16px-regular"],
      ["32", "typography-body-small-14px-regular"],
      ["24", "typography-description-12px-regular"],
    ] as const)("draws a grey regular-weight label at size %s", (size, typography) => {
      render(
        <Button variant="tertiaryMuted" size={size}>
          Back
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Back" });
      expect(button).toHaveClass("bg-transparent", "text-content-secondary", typography);
      expect(button.className).not.toMatch(/semibold/);
    });

    it("has no accessibility violations", async () => {
      const { container } = render(<Button variant="tertiaryMuted">Skip</Button>);
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe("tertiaryDestructive variant", () => {
    it("uses the tertiary error tokens", () => {
      render(<Button variant="tertiaryDestructive">Revoke</Button>);
      expect(screen.getByRole("button", { name: "Revoke" })).toHaveClass(
        "bg-buttons-tertiary-error-default",
        "text-buttons-tertiary-error-content",
        "hover:bg-buttons-tertiary-error-hover",
      );
    });

    it("matches tertiary when disabled", () => {
      render(
        <>
          <Button variant="tertiary" disabled>
            Tertiary
          </Button>
          <Button variant="tertiaryDestructive" disabled>
            Revoke
          </Button>
        </>,
      );
      expect(screen.getByRole("button", { name: "Revoke" }).className).toBe(
        screen.getByRole("button", { name: "Tertiary" }).className,
      );
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(<Button>Accessible Button</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations when disabled", async () => {
      const { container } = render(<Button disabled>Disabled Button</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations with icons", async () => {
      const { container } = render(
        <Button leftIcon={<span>L</span>} rightIcon={<span>R</span>}>
          Button with Icons
        </Button>,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations when loading", async () => {
      const { container } = render(<Button loading>Loading Button</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations when asChild + loading", async () => {
      const { container } = render(
        <Button asChild loading>
          <a href="/test">Link Button</a>
        </Button>,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations with price and discount", async () => {
      const { container } = render(
        <Button discount="$19.99" price="$9.99">
          Subscribe
        </Button>,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations for all variant types", async () => {
      const variants: ButtonVariant[] = [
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
        "text",
      ];

      for (const variant of variants) {
        const { container } = render(<Button variant={variant}>{variant} Button</Button>);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
      }
    });

    it("has no accessibility violations for negative-aware variants when negative", async () => {
      const variants: ButtonVariant[] = ["primary", "secondary", "tertiary", "outline"];
      for (const variant of variants) {
        const { container } = render(
          <div className="bg-surface-primary-inverted p-4">
            <Button variant={variant} negative>
              {variant} negative
            </Button>
          </div>,
        );
        const results = await axe(container);
        expect(results).toHaveNoViolations();
      }
    });
  });

  describe("negative prop", () => {
    const NEGATIVE_AWARE: ButtonVariant[] = [
      "primary",
      "secondary",
      "tertiary",
      "outline",
      "brand",
    ];

    it.each(NEGATIVE_AWARE)("changes className for variant %s when negative=true", (variant) => {
      const { rerender } = render(
        <Button variant={variant} data-testid="button">
          Label
        </Button>,
      );
      const defaultClass = screen.getByTestId("button").className;
      rerender(
        <Button variant={variant} negative data-testid="button">
          Label
        </Button>,
      );
      const negativeClass = screen.getByTestId("button").className;
      expect(negativeClass).not.toBe(defaultClass);
    });

    const NON_NEGATIVE_AWARE: ButtonVariant[] = [
      "destructive",
      "secondaryDestructive",
      "white",
      "alwaysBlack",
      "ai",
      "link",
      "tertiaryDestructive",
      "text",
    ];

    it.each(NON_NEGATIVE_AWARE)("is a no-op for variant %s", (variant) => {
      const { rerender } = render(
        <Button variant={variant} data-testid="button">
          Label
        </Button>,
      );
      const defaultClass = screen.getByTestId("button").className;
      rerender(
        <Button variant={variant} negative data-testid="button">
          Label
        </Button>,
      );
      const negativeClass = screen.getByTestId("button").className;
      expect(negativeClass).toBe(defaultClass);
    });
  });

  describe("v2 palette", () => {
    it("keeps a disabled secondary button on its resting fill, and leaves primary on the disabled fill", () => {
      render(
        <>
          <Button variant="secondary" disabled>
            Secondary
          </Button>
          <Button variant="primary" disabled>
            Primary
          </Button>
        </>,
      );
      expect(screen.getByRole("button", { name: "Secondary" })).toHaveClass(
        "bg-buttons-disabled-default",
        "theme-v2:bg-buttons-secondary-default",
      );
      const primary = screen.getByRole("button", { name: "Primary" });
      expect(primary).toHaveClass("bg-buttons-disabled-default");
      expect(primary).not.toHaveClass("theme-v2:bg-buttons-secondary-default");
    });
  });
});
