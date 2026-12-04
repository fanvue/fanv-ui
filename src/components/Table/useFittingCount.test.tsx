import { act, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useFittingCount } from "./useFittingCount";

function Probe() {
  const rulerRef = React.useRef<HTMLDivElement>(null);
  const fitting = useFittingCount(rulerRef, 3);
  return (
    <div ref={rulerRef} data-testid="ruler">
      <div>
        <span />
        <span />
        <span />
        <span />
      </div>
      <output>{String(fitting === null ? null : fitting.count)}</output>
    </div>
  );
}

function mockRects(getAvailableWidth: () => number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.dataset.testid === "ruler") return new DOMRect(0, 0, getAvailableWidth(), 24);
    if (!this.parentElement?.parentElement?.dataset.testid) return new DOMRect();
    const index = Array.from(this.parentElement.children).indexOf(this);
    return new DOMRect(index * 110, 0, 100, 24);
  });
}

describe("useFittingCount", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns null while the ruler has no width", () => {
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent("null");
  });

  it("returns -1, not null, when the items are measured but not even the indicator fits", () => {
    mockRects(() => 60);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent("-1");
  });

  it("returns the item count when every item fits", () => {
    mockRects(() => 1000);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent("3");
  });

  it("reserves room for the +N indicator", () => {
    mockRects(() => 250);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent("1");
  });

  it("returns 0 when not even the first item fits beside the +N indicator", () => {
    mockRects(() => 150);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent("0");
  });

  it("measures again when the ruler is resized", () => {
    let notify: () => void = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    let width = 1000;
    mockRects(() => width);
    render(<Probe />);
    expect(screen.getByRole("status")).toHaveTextContent("3");

    width = 250;
    act(() => notify());

    expect(screen.getByRole("status")).toHaveTextContent("1");
  });
});
