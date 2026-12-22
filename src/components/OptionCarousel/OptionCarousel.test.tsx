import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { OptionCarousel } from "./OptionCarousel";

const renderCarousel = (props: Partial<React.ComponentProps<typeof OptionCarousel>> = {}) => {
  const scrollTo = vi.fn();
  HTMLElement.prototype.scrollTo = scrollTo;
  render(
    <OptionCarousel title="Gym set" {...props}>
      <span>One</span>
      <span>Two</span>
      <span>Three</span>
    </OptionCarousel>,
  );
  const scroller = screen.getByRole("group", { name: /^1/ }).parentElement as HTMLElement;
  const set = (el: Element, key: string, value: number) =>
    Object.defineProperty(el, key, { configurable: true, value });
  const layOut = (scrollLeft: number) => {
    set(scroller, "clientWidth", 300);
    set(scroller, "scrollLeft", scrollLeft);
    Array.from(scroller.children).forEach((slide, index) => {
      set(slide, "offsetWidth", 100);
      set(slide, "offsetLeft", 100 + index * 112);
    });
  };
  return { scroller, layOut, scrollTo };
};

describe("OptionCarousel", () => {
  describe("API", () => {
    it("forwards className and ref to the region named by the title, with counter and slide labels", () => {
      const ref = React.createRef<HTMLElement>();
      renderCarousel({ className: "custom", ref });
      const region = screen.getByRole("region", { name: "Gym set" });
      expect(region).toHaveClass("custom");
      expect(region).toHaveAttribute("aria-roledescription", "carousel");
      expect(ref.current).toBe(region);
      expect(screen.getByText("Gym set · 1 of 3")).toBeInTheDocument();
      expect(screen.getAllByRole("group")[0]).toHaveAttribute("aria-roledescription", "slide");
    });

    it("starts on defaultIndex and formats with formatCounter and formatTitle", () => {
      renderCarousel({
        defaultIndex: 2,
        formatCounter: (current, total) => `${current}/${total}`,
        formatTitle: (title, counter) => `${counter}: ${title}`,
        roleDescriptions: { carousel: "carrusel", slide: "diapositiva" },
      });
      expect(screen.getByText("3/3: Gym set")).toBeInTheDocument();
      expect(screen.getByRole("group", { name: "3/3" })).toHaveAttribute("aria-current", "true");
      expect(screen.getByRole("group", { name: "1/3" })).not.toHaveAttribute("aria-current");
      const [slide] = screen.getAllByRole("group");
      expect(slide).toHaveAttribute("aria-roledescription", "diapositiva");
      expect(screen.getByRole("region")).toHaveAttribute("aria-roledescription", "carrusel");
    });

    it.each([
      ["ArrowRight", 0, 112],
      ["ArrowLeft", 0, 0],
      ["End", 0, 224],
      ["Home", 2, 0],
    ])("scrolls on %s from slide %i to left %i", (key, defaultIndex, left) => {
      const { scroller, layOut, scrollTo } = renderCarousel({ defaultIndex });
      layOut(0);
      scrollTo.mockClear();
      fireEvent.keyDown(scroller, { key });
      expect(scrollTo).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ left }));
      expect(scrollTo.mock.contexts[0]).toBe(scroller);
    });

    it("leaves keys pressed inside a slide's own controls alone", () => {
      const { scroller, layOut, scrollTo } = renderCarousel();
      layOut(0);
      const input = document.createElement("input");
      scroller.children[0]?.append(input);
      scrollTo.mockClear();
      fireEvent.keyDown(input, { key: "End" });
      expect(scrollTo).not.toHaveBeenCalled();
    });

    it("moves the counter to the centred slide on scroll", () => {
      const onIndexChange = vi.fn();
      const { scroller, layOut } = renderCarousel({ onIndexChange });
      layOut(112);
      fireEvent.scroll(scroller);
      fireEvent.scroll(scroller);
      expect(screen.getByText("Gym set · 2 of 3")).toBeInTheDocument();
      expect(onIndexChange).toHaveBeenCalledExactlyOnceWith(1);
    });
  });

  it("mounts where the DOM has no scrollTo", () => {
    Reflect.deleteProperty(HTMLElement.prototype, "scrollTo");
    expect(() => render(<OptionCarousel title="A">{"One"}</OptionCarousel>)).not.toThrow();
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { scroller } = renderCarousel();
      expect(await axe(scroller.parentElement as HTMLElement)).toHaveNoViolations();
    });
  });
});
