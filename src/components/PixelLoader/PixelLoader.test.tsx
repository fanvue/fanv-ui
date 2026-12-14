import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { PixelLoader } from "./PixelLoader";

describe("PixelLoader", () => {
  describe("API", () => {
    it("names its progress bar", () => {
      render(<PixelLoader label="Uploading media" />);
      expect(screen.getByRole("progressbar", { name: "Uploading media" })).toBeInTheDocument();
    });

    it("announces how much is done, rounded, when it has a value", () => {
      render(<PixelLoader label="Uploading media" value={40.6} />);
      const progressbar = screen.getByRole("progressbar", { name: "Uploading media" });
      expect(progressbar).toHaveAttribute("aria-valuenow", "41");
      expect(progressbar).toHaveAttribute("aria-valuemin", "0");
      expect(progressbar).toHaveAttribute("aria-valuemax", "100");
    });

    it("announces no progress while the work has none", () => {
      render(<PixelLoader label="Processing" />);
      const progressbar = screen.getByRole("progressbar", { name: "Processing" });
      expect(progressbar).not.toHaveAttribute("aria-valuenow");
      expect(progressbar).not.toHaveAttribute("aria-valuemin");
      expect(progressbar).not.toHaveAttribute("aria-valuemax");
    });

    it("fills its parent with a 10 × 13 grid of pixels hidden from assistive tech", () => {
      render(<PixelLoader label="Processing" />);
      const progressbar = screen.getByRole("progressbar", { name: "Processing" });
      const cells = progressbar.querySelectorAll('[data-slot="pixel-loader-cell"]');
      expect(progressbar).toHaveClass(
        "absolute",
        "inset-0",
        "grid-cols-10",
        "bg-surface-secondary",
      );
      expect(cells).toHaveLength(130);
      for (const cell of cells) {
        expect(cell).toHaveAttribute("aria-hidden", "true");
      }
    });

    it("builds the pixels in a scattered order within 1.2s, the same on every render", () => {
      const { unmount } = render(<PixelLoader label="Processing" />);
      const delays = () =>
        [...document.querySelectorAll<HTMLElement>('[data-slot="pixel-loader-cell"]')].map(
          (cell) => cell.style.animationDelay,
        );
      const first = delays();
      unmount();
      render(<PixelLoader label="Processing" />);

      expect(delays()).toEqual(first);
      expect(new Set(first).size).toBeGreaterThan(100);
      expect(first).not.toEqual(
        [...first].sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10)),
      );
      expect(Math.max(...first.map((delay) => Number.parseInt(delay, 10)))).toBeLessThanOrEqual(
        1200,
      );
    });

    it("animates every pixel, and pulses them together with reduced motion", () => {
      render(<PixelLoader label="Processing" />);
      const progressbar = screen.getByRole("progressbar", { name: "Processing" });
      expect(progressbar).toHaveClass("motion-reduce:animate-pixel-loader-pulse");
      for (const cell of progressbar.querySelectorAll('[data-slot="pixel-loader-cell"]')) {
        expect(cell).toHaveClass("animate-pixel-loader-build", "rounded-3xs");
      }
    });

    it("forwards its ref, className and attributes", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(<PixelLoader ref={ref} label="Processing" className="rounded-md" data-testid="x" />);
      const progressbar = screen.getByRole("progressbar", { name: "Processing" });
      expect(ref.current).toBe(progressbar);
      expect(progressbar).toHaveClass("rounded-md");
      expect(progressbar).toHaveAttribute("data-testid", "x");
    });
  });

  describe("Accessibility", () => {
    it("has no axe violations", async () => {
      const { container } = render(
        <div className="relative h-32.5 w-25">
          <PixelLoader label="Uploading media" value={40} />
        </div>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
