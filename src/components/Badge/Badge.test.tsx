import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Badge } from "./Badge";

describe("Badge", () => {
  describe("API", () => {
    it("applies custom className", () => {
      render(<Badge className="custom-class">Custom</Badge>);
      const badge = screen.getByTestId("badge");
      expect(badge).toHaveClass("custom-class");
    });

    it("renders as a Slot when asChild is true", () => {
      render(
        <Badge asChild>
          <a href="/test">Link Badge</a>
        </Badge>,
      );
      const link = screen.getByRole("link", { name: /Link Badge/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/test");
    });
  });

  describe("leftDot behavior", () => {
    it("renders leftDot by default", () => {
      const { container } = render(<Badge>With Dot</Badge>);
      const dot = container.querySelector('[aria-hidden="true"].rounded-full');
      expect(dot).toBeInTheDocument();
    });

    it("hides leftDot when leftDot is false", () => {
      const { container } = render(<Badge leftDot={false}>No Dot</Badge>);
      const dot = container.querySelector('[aria-hidden="true"].rounded-full');
      expect(dot).not.toBeInTheDocument();
    });

    it("renders dot on the left (before text)", () => {
      const { container } = render(<Badge>Left Dot</Badge>);
      const badge = container.querySelector("span");
      const dot = badge?.querySelector('[aria-hidden="true"].rounded-full');

      expect(dot).toBeInTheDocument();

      const badgeHTML = badge?.innerHTML || "";
      const dotIndex = badgeHTML.indexOf('aria-hidden="true"');
      const textIndex = badgeHTML.indexOf("Left Dot");

      expect(dotIndex).toBeGreaterThan(-1);
      expect(textIndex).toBeGreaterThan(-1);
      expect(dotIndex).toBeLessThan(textIndex);
    });

    it("renders correct dot color for dark variant", () => {
      const { container } = render(<Badge variant="dark">Dark</Badge>);
      const dot = container.querySelector('[aria-hidden="true"].rounded-full');
      expect(dot).toHaveClass("bg-content-always-white");
    });
  });

  describe("V2 variants", () => {
    it("uses a neutral surface and colours only the pip for semantic variants", () => {
      const { container } = render(<Badge variant="success">Active</Badge>);
      const badge = screen.getByTestId("badge");
      expect(badge).toHaveClass("bg-buttons-secondary-default");
      expect(badge).toHaveClass("text-content-primary");
      const dot = container.querySelector('[aria-hidden="true"].rounded-full');
      expect(dot).toHaveClass("bg-success-content");
    });

    it("applies a filled surface for colour-emphasis variants", () => {
      render(<Badge variant="successColour">Active</Badge>);
      expect(screen.getByTestId("badge")).toHaveClass("bg-success-surface");
    });

    it("inverts the text colour for the negative variant", () => {
      render(<Badge variant="negative">On dark</Badge>);
      expect(screen.getByTestId("badge")).toHaveClass("text-content-primary-inverted");
    });

    it("uses the always-white surface for the aiGenerated variant", () => {
      render(<Badge variant="aiGenerated">AI Generated</Badge>);
      expect(screen.getByTestId("badge")).toHaveClass("bg-buttons-always-white-default");
    });

    it("uses a brand pip on a translucent surface for the alwaysWhite variant", () => {
      const { container } = render(<Badge variant="alwaysWhite">On brand</Badge>);
      const badge = screen.getByTestId("badge");
      expect(badge).toHaveClass("bg-buttons-secondary-negative-default");
      expect(badge).toHaveClass("text-content-always-white");
      const dot = container.querySelector('[aria-hidden="true"].rounded-full');
      expect(dot).toHaveClass("bg-brand-primary-default");
    });

    it("applies the badge caps typography", () => {
      render(<Badge>Caps</Badge>);
      expect(screen.getByTestId("badge")).toHaveClass("typography-badge-badgecaps");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(<Badge>Accessible Badge</Badge>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("marks decorative elements as aria-hidden", () => {
      const { container } = render(
        <Badge leftIcon={<span>icon</span>} rightIcon={<span>icon</span>}>
          Badge
        </Badge>,
      );
      const hiddenElements = container.querySelectorAll('[aria-hidden="true"]');
      // Should have dot + left icon wrapper + right icon wrapper
      expect(hiddenElements.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("v2 palette", () => {
    it("keeps the neutral badges on a 10% fill, apart from the coloured ones", () => {
      render(
        <>
          <Badge>Draft</Badge>
          <Badge variant="successColour">Paid</Badge>
        </>,
      );
      expect(screen.getByText("Draft").parentElement).toHaveClass("theme-v2:bg-neutral-alphas-100");
      const coloured = screen.getByText("Paid").parentElement;
      expect(coloured).toHaveClass("bg-success-surface");
      expect(coloured).not.toHaveClass("theme-v2:bg-neutral-alphas-100");
    });
  });
});
