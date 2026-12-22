import { act, render, screen, waitFor } from "@testing-library/react";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { LoadingStatus } from "./LoadingStatus";

describe("LoadingStatus", () => {
  describe("API", () => {
    it("starts empty and adds the label shortly after loading starts", async () => {
      render(<LoadingStatus loading label="Loading earnings" />);
      const region = screen.getByRole("status");
      expect(region.textContent).toBe("");
      await waitFor(() => expect(region).toHaveTextContent("Loading earnings"));
      expect(screen.getByRole("status")).toBe(region);
    });

    it("renders an empty region on the server while loading", () => {
      const html = renderToString(<LoadingStatus loading label="Loading earnings" />);
      expect(html).toContain('role="status"');
      expect(html).not.toContain("Loading earnings");
    });

    it("keeps the same region mounted, empties it at once, and announces the next load", async () => {
      const { rerender } = render(<LoadingStatus loading label="Loading earnings" />);
      const region = screen.getByRole("status");
      await waitFor(() => expect(region).toHaveTextContent("Loading earnings"));

      rerender(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(screen.getByRole("status")).toBe(region);
      expect(region.textContent).toBe("");

      rerender(<LoadingStatus loading label="Loading earnings" />);
      expect(region.textContent).toBe("");
      await waitFor(() => expect(region).toHaveTextContent("Loading earnings"));
    });

    it("announces nothing when loading ends before the label is added", () => {
      vi.useFakeTimers();
      try {
        const { rerender } = render(<LoadingStatus loading label="Loading earnings" />);
        rerender(<LoadingStatus loading={false} label="Loading earnings" />);
        act(() => vi.runAllTimers());
        expect(screen.getByRole("status").textContent).toBe("");
      } finally {
        vi.useRealTimers();
      }
    });

    it("is mounted and empty when first rendered without loading", () => {
      render(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(screen.getByRole("status").textContent).toBe("");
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
      await screen.findByText("Loading earnings");
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations once loaded", async () => {
      const { container } = render(<LoadingStatus loading={false} label="Loading earnings" />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
