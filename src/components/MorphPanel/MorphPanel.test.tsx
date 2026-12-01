import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { MorphPanel } from "./MorphPanel";

let height = 100;
let liveHeight: number | null = null;
let heightReads: string[] = [];

function mockReducedMotion(initial: boolean) {
  let matches = initial;
  const listeners = new Set<() => void>();
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      get matches() {
        return matches;
      },
      media: query,
      onchange: null,
      addEventListener: (_: string, fn: () => void) => listeners.add(fn),
      removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  return {
    set: (next: boolean) =>
      act(() => {
        matches = next;
        for (const fn of listeners) fn();
      }),
  };
}

const panel = () => document.querySelector<HTMLElement>("[data-morph-panel]");
const view = () => document.querySelector<HTMLElement>("[data-morph-panel] > div");

function renderAt(step: number, label = `View ${step}`) {
  return <MorphPanel step={step}>{label}</MorphPanel>;
}

beforeEach(() => {
  height = 100;
  liveHeight = null;
  heightReads = [];
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
    configurable: true,
    get(this: HTMLElement) {
      heightReads.push(this.style.height);
      if (liveHeight !== null && this.style.transition) return liveHeight;
      return height;
    },
  });
});

type AnimateCall = { el: Element; keyframes: Keyframe[]; options: KeyframeAnimationOptions };
let animateCalls: AnimateCall[] = [];

/** jsdom has no Web Animations API; record each call and hand back a finishable animation. */
function mockAnimate() {
  animateCalls = [];
  const listeners = new Map<string, Map<Element, (() => void)[]>>([
    ["finish", new Map()],
    ["cancel", new Map()],
  ]);
  Object.defineProperty(HTMLElement.prototype, "animate", {
    configurable: true,
    writable: true,
    value(this: HTMLElement, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
      animateCalls.push({ el: this, keyframes, options });
      return {
        addEventListener: (type: string, fn: () => void) => {
          const byEl = listeners.get(type);
          byEl?.set(this, [...(byEl.get(this) ?? []), fn]);
        },
      };
    },
  });
  const fire = (type: string) => (el: Element) => {
    for (const fn of listeners.get(type)?.get(el) ?? []) fn();
  };
  return { finish: fire("finish"), cancel: fire("cancel") };
}

let resizeCallbacks: (() => void)[] = [];
function mockResizeObserver() {
  resizeCallbacks = [];
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(cb: () => void) {
        resizeCallbacks.push(cb);
      }
      observe() {}
      disconnect() {}
    },
  );
}
const fireResize = () =>
  act(() => {
    for (const cb of resizeCallbacks) cb();
  });

function renderView(step: number, title = `Title ${step}`) {
  return (
    <MorphPanel step={step}>
      <div data-morph-static="">
        <h2>{title}</h2>
        <button type="button">Close</button>
      </div>
      <div data-testid="body">Body {step}</div>
    </MorphPanel>
  );
}

afterEach(() => {
  Reflect.deleteProperty(HTMLElement.prototype, "animate");
  Reflect.deleteProperty(HTMLElement.prototype, "offsetHeight");
  vi.unstubAllGlobals();
  Reflect.deleteProperty(window, "matchMedia");
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("MorphPanel", () => {
  describe("views", () => {
    it("shows the first view without a transition", () => {
      render(renderAt(0));
      expect(screen.getByText("View 0")).toBeInTheDocument();
      expect(view()).not.toHaveAttribute("data-direction");
      expect(panel()?.style.height).toBe("");
    });

    it("nudges a deeper view in 8px from the right and a shallower one from the left", () => {
      mockAnimate();
      const { rerender } = render(renderView(0));
      rerender(renderView(1));
      expect(view()).toHaveAttribute("data-direction", "forward");
      const forward = animateCalls.find((c) => c.el === screen.getByTestId("body"));
      expect(forward?.keyframes[0]).toEqual({ opacity: 0, transform: "translateX(8px)" });
      expect(forward?.options).toMatchObject({ duration: 220, delay: 60, fill: "backwards" });
      animateCalls = [];
      rerender(renderView(0));
      expect(view()).toHaveAttribute("data-direction", "back");
      const back = animateCalls.find((c) => c.el === screen.getByTestId("body"));
      expect(back?.keyframes[0]).toEqual({ opacity: 0, transform: "translateX(-8px)" });
    });

    it("holds a static part still and only fades its heading", () => {
      mockAnimate();
      const { rerender } = render(renderView(0));
      rerender(renderView(1));
      const header = screen.getByRole("heading", { name: "Title 1" }).parentElement;
      expect(animateCalls.some((c) => c.el === header)).toBe(false);
      const heading = animateCalls.find(
        (c) => c.el === screen.getByRole("heading", { name: "Title 1" }),
      );
      expect(heading?.keyframes).toEqual([{ opacity: 0 }, { opacity: 1 }]);
    });

    it("fades a hidden copy of the old view out over the new one, then removes it", () => {
      const { finish } = mockAnimate();
      const { rerender } = render(renderView(0));
      rerender(renderView(1));
      const copy = panel()?.lastElementChild as HTMLElement;
      expect(copy).not.toBe(view());
      expect(copy).toHaveAttribute("aria-hidden", "true");
      expect(copy).toHaveTextContent("Body 0");
      expect(screen.getByTestId("body")).toHaveTextContent("Body 1");
      expect(animateCalls.find((c) => c.el === copy)?.keyframes).toEqual([
        { opacity: 1 },
        { opacity: 0 },
      ]);
      finish(copy);
      expect(panel()?.contains(copy)).toBe(false);
    });

    it("keeps the copy out of reach: inert, unclickable, and with only the heading of a static part", () => {
      mockAnimate();
      const { rerender } = render(renderView(0));
      rerender(renderView(1));
      const copy = panel()?.lastElementChild as HTMLElement;
      expect(copy).toHaveAttribute("inert");
      expect(copy.style.pointerEvents).toBe("none");
      const staticPart = copy.querySelector<HTMLElement>("[data-morph-static]");
      expect(staticPart?.querySelector("h2")?.style.visibility).toBe("");
      expect(staticPart?.querySelector("button")?.style.visibility).toBe("hidden");
      expect(screen.getAllByTestId("body")).toEqual([view()?.lastElementChild]);
    });

    it("removes the copy when its fade is cancelled", () => {
      const { cancel } = mockAnimate();
      const { rerender } = render(renderView(0));
      rerender(renderView(1));
      const copy = panel()?.lastElementChild as HTMLElement;
      expect(copy).toHaveTextContent("Body 0");
      cancel(copy);
      expect(panel()?.contains(copy)).toBe(false);
    });

    it("strips form and labelling attributes from the copy", () => {
      mockAnimate();
      const field = (step: number) => (
        <MorphPanel step={step}>
          {step === 0 && (
            <input
              aria-label="Code"
              required
              pattern="[0-9]+"
              form="checkout"
              aria-describedby="hint"
            />
          )}
          {step === 1 && <p>Done</p>}
        </MorphPanel>
      );
      const { rerender } = render(field(0));
      rerender(field(1));
      const copied = panel()?.lastElementChild?.querySelector("input");
      expect(copied).toHaveAttribute("aria-label", "Code");
      for (const attr of ["required", "pattern", "form", "aria-describedby"]) {
        expect(copied).not.toHaveAttribute(attr);
      }
    });

    it("keeps the state of content that stays across a step change", async () => {
      const user = userEvent.setup();
      const form = (step: number) => (
        <MorphPanel step={step}>
          <form>
            <input aria-label="Name" />
            {step === 0 ? <p>Details</p> : <p>Confirm</p>}
          </form>
        </MorphPanel>
      );
      const { rerender } = render(form(0));
      await user.type(screen.getByRole("textbox", { name: "Name" }), "Ada");
      rerender(form(1));
      expect(screen.getByText("Confirm")).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue("Ada");
    });

    it("forwards className and ref to the panel", () => {
      const ref = { current: null as HTMLDivElement | null };
      render(
        <MorphPanel ref={ref} step={0} className="custom">
          View
        </MorphPanel>,
      );
      expect(ref.current).toBe(panel());
      expect(panel()).toHaveClass("custom");
    });
  });

  describe("focus", () => {
    function Steps({ step, onNext }: { step: number; onNext?: () => void }) {
      return (
        <MorphPanel step={step}>
          <h2>{step === 0 ? "Settings" : "Edit tag"}</h2>
          {step === 0 && (
            <button type="button" onClick={onNext}>
              Next
            </button>
          )}
        </MorphPanel>
      );
    }

    it("moves focus to the new view's heading", async () => {
      const user = userEvent.setup();
      function Harness() {
        const [step, setStep] = React.useState(0);
        return <Steps step={step} onNext={() => setStep(1)} />;
      }
      render(<Harness />);
      await user.click(screen.getByRole("button", { name: "Next" }));
      expect(screen.getByRole("heading", { name: "Edit tag" })).toHaveFocus();
    });

    it("leaves focus that has moved outside the panel", () => {
      const { rerender } = render(
        <>
          <input aria-label="Search" />
          <Steps step={0} />
        </>,
      );
      screen.getByRole("textbox", { name: "Search" }).focus();
      rerender(
        <>
          <input aria-label="Search" />
          <Steps step={1} />
        </>,
      );
      expect(screen.getByRole("heading", { name: "Edit tag" })).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
    });
  });

  describe("height", () => {
    it("morphs from the old view's height to the new one's, then lets go", () => {
      vi.useFakeTimers();
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      expect(panel()?.style.height).toBe("240px");
      expect(panel()?.style.transition).toBe("height 300ms cubic-bezier(0.22, 1, 0.36, 1)");
      expect(panel()?.style.overflow).toBe("hidden");
      act(() => {
        vi.advanceTimersByTime(350);
      });
      expect(panel()?.style.height).toBe("");
      expect(panel()?.style.transition).toBe("");
      expect(panel()?.style.overflow).toBe("");
    });

    it("eases to the height of content that loads just after a step change", () => {
      vi.useFakeTimers();
      mockResizeObserver();
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      act(() => {
        vi.advanceTimersByTime(350);
      });
      expect(panel()?.style.height).toBe("");
      height = 500;
      fireResize();
      expect(panel()?.style.height).toBe("500px");
      expect(panel()?.style.transition).toBe("height 300ms cubic-bezier(0.22, 1, 0.36, 1)");
    });

    it("eases on when content changes size during the morph", () => {
      vi.useFakeTimers();
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      height = 500;
      act(() => {
        vi.advanceTimersByTime(330);
      });
      expect(panel()?.style.height).toBe("500px");
      expect(panel()?.style.transition).toBe("height 300ms cubic-bezier(0.22, 1, 0.36, 1)");
    });

    it("lets a size change long after a step change happen instantly", () => {
      vi.useFakeTimers();
      mockResizeObserver();
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      height = 500;
      fireResize();
      expect(panel()?.style.height).toBe("");
      expect(panel()?.style.transition).toBe("");
    });

    it("measures layout height, so an entrance scale on an ancestor does not skew the start", () => {
      vi.useFakeTimers();
      vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
        () => ({ height: height * 0.95, width: 300 }) as DOMRect,
      );
      const { rerender } = render(renderAt(0));
      height = 240;
      heightReads = [];
      rerender(renderAt(1));
      expect(heightReads).toContain("100px");
      expect(panel()?.style.height).toBe("240px");
    });

    it("starts an interrupting morph from the panel's live height", () => {
      vi.useFakeTimers();
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      act(() => {
        vi.advanceTimersByTime(150);
      });
      liveHeight = 170;
      height = 300;
      heightReads = [];
      rerender(renderAt(2));
      expect(heightReads).toContain("170px");
      expect(panel()?.style.height).toBe("300px");
    });

    it("does not morph when the view's own content changes", () => {
      const { rerender } = render(renderAt(0, "Short"));
      height = 240;
      rerender(renderAt(0, "Much longer content"));
      expect(screen.getByText("Much longer content")).toBeInTheDocument();
      expect(panel()?.style.transition).toBe("");
      expect(view()).not.toHaveAttribute("data-direction");
    });
  });

  describe("reduced motion", () => {
    it("swaps views instantly", () => {
      mockReducedMotion(true);
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      expect(screen.getByText("View 1")).toBeInTheDocument();
      expect(view()).toHaveAttribute("data-direction", "forward");
      expect(panel()?.style.transition).toBe("");
      expect(panel()?.style.height).toBe("");
    });

    it("releases the panel when reduced motion turns on mid-morph", () => {
      vi.useFakeTimers();
      mockResizeObserver();
      const motion = mockReducedMotion(false);
      const { rerender } = render(renderAt(0));
      height = 240;
      rerender(renderAt(1));
      expect(panel()?.style.height).toBe("240px");
      motion.set(true);
      act(() => {
        vi.advanceTimersByTime(350);
      });
      expect(panel()?.style.height).toBe("");
      expect(panel()?.style.overflow).toBe("");
      expect(panel()?.style.transition).toBe("");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(renderAt(0));
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
