import { act, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useFittingCount } from "./useFittingCount";

const SPAN_KEYS = ["a", "b", "c", "d"];

function Probe({ itemCount = 3 }: { itemCount?: number }) {
  const rulerRef = React.useRef<HTMLDivElement>(null);
  const fitting = useFittingCount(rulerRef, itemCount);
  return (
    <div ref={rulerRef} data-testid="ruler">
      <div>
        {SPAN_KEYS.slice(0, itemCount + 1).map((key) => (
          <span key={key} />
        ))}
      </div>
      <output>{JSON.stringify(fitting)}</output>
    </div>
  );
}

function mockRects(
  getAvailableWidth: () => number,
  rectAt: (index: number) => DOMRect = (index) => new DOMRect(index * 110, 0, 100, 24),
) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    if (this.dataset.testid === "ruler") return new DOMRect(0, 0, getAvailableWidth(), 24);
    if (!this.parentElement?.parentElement?.dataset.testid) return new DOMRect();
    const index = Array.from(this.parentElement.children).indexOf(this);
    return rectAt(index);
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

    expect(screen.getByRole("status")).toHaveTextContent('{"count":-1}');
  });

  it("returns the item count when every item fits", () => {
    mockRects(() => 1000);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent('{"count":3}');
  });

  it("reserves room for the +N indicator", () => {
    mockRects(() => 250);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent('{"count":1}');
  });

  it("returns 0 when not even the first item fits beside the +N indicator", () => {
    mockRects(() => 150);
    render(<Probe />);

    expect(screen.getByRole("status")).toHaveTextContent('{"count":0}');
  });

  describe("cutting the next item", () => {
    const rects = (...boxes: [number, number][]) => {
      return (index: number) => {
        const box = boxes[index];
        return box ? new DOMRect(box[0], 0, box[1], 24) : new DOMRect();
      };
    };

    it("gives the last item the room beside it, with no indicator reserved after it", () => {
      mockRects(() => 300, rects([0, 150], [158, 150], [316, 50]));
      render(<Probe itemCount={2} />);

      expect(screen.getByRole("status")).toHaveTextContent('{"count":1,"truncatedWidth":142}');
    });

    it("cuts a single long item to the whole row", () => {
      mockRects(() => 300, rects([0, 400], [408, 50]));
      render(<Probe itemCount={1} />);

      expect(screen.getByRole("status")).toHaveTextContent('{"count":0,"truncatedWidth":300}');
    });

    it("cuts at exactly 104px and folds the item below it", () => {
      mockRects(() => 104, rects([0, 400], [408, 50]));
      const { unmount } = render(<Probe itemCount={1} />);
      expect(screen.getByRole("status")).toHaveTextContent('{"count":0,"truncatedWidth":104}');
      unmount();

      mockRects(() => 103, rects([0, 400], [408, 50]));
      render(<Probe itemCount={1} />);
      expect(screen.getByRole("status")).toHaveTextContent('{"count":0}');
    });

    it("rounds a fractional width down", () => {
      mockRects(() => 150.7, rects([0, 400], [408, 50]));
      render(<Probe itemCount={1} />);

      expect(screen.getByRole("status")).toHaveTextContent('{"count":0,"truncatedWidth":150}');
    });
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
    expect(screen.getByRole("status")).toHaveTextContent('{"count":3}');

    width = 250;
    act(() => notify());

    expect(screen.getByRole("status")).toHaveTextContent('{"count":1}');
  });
});
