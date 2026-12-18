import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { LoadingStatus } from "./LoadingStatus";

describe("LoadingStatus", () => {
  describe("API", () => {
    it("announces the label while loading", () => {
      render(<LoadingStatus loading label="Loading earnings" />);
      expect(screen.getByRole("status")).toHaveTextContent("Loading earnings");
    });

    it("keeps the same region mounted and empties it when loading ends", () => {
      const { rerender } = render(<LoadingStatus loading label="Loading earnings" />);
      const region = screen.getByRole("status");
      expect(region).toHaveTextContent("Loading earnings");

      rerender(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(screen.getByRole("status")).toBe(region);
      expect(region.textContent).toBe("");

      rerender(<LoadingStatus loading label="Loading earnings" />);
      expect(screen.getByRole("status")).toBe(region);
      expect(region).toHaveTextContent("Loading earnings");
    });

    it("is mounted and empty when first rendered without loading", () => {
      render(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(screen.getByRole("status").textContent).toBe("");
    });

    it("is visually hidden", () => {
      render(<LoadingStatus loading label="Loading earnings" />);
      expect(screen.getByRole("status")).toHaveClass("sr-only");
    });

    it("applies custom className and forwards ref", () => {
      const ref = React.createRef<HTMLSpanElement>();
      render(<LoadingStatus ref={ref} loading label="Loading earnings" className="custom" />);
      expect(ref.current).toBe(screen.getByRole("status"));
      expect(ref.current).toHaveClass("sr-only", "custom");
    });

    it("passes other span attributes through", () => {
      render(
        <LoadingStatus
          loading
          label="Loading earnings"
          id="earnings-status"
          data-testid="status"
        />,
      );
      const region = screen.getByTestId("status");
      expect(region).toHaveAttribute("id", "earnings-status");
      expect(region).toHaveAttribute("role", "status");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations while loading", async () => {
      const { container } = render(<LoadingStatus loading label="Loading earnings" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations once loaded", async () => {
      const { container } = render(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
