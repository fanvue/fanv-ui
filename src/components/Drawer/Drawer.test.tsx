import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import type { DrawerContentProps, DrawerPosition } from "./Drawer";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./Drawer";

function renderDrawer(
  contentProps?: Partial<DrawerContentProps>,
  drawerProps?: { overlay?: boolean },
) {
  return render(
    <Drawer {...drawerProps}>
      <DrawerTrigger>Open drawer</DrawerTrigger>
      <DrawerContent aria-describedby={undefined} {...contentProps}>
        <DrawerHeader>
          <DrawerTitle>Test title</DrawerTitle>
          <DrawerDescription>Test description</DrawerDescription>
        </DrawerHeader>
        <p>Drawer body</p>
        <DrawerFooter>
          <DrawerClose>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>,
  );
}

describe("Drawer", () => {
  describe("rendering", () => {
    it("does not render content when closed", () => {
      renderDrawer();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("renders the trigger", () => {
      renderDrawer();
      expect(screen.getByRole("button", { name: "Open drawer" })).toBeInTheDocument();
    });

    it("renders content when opened", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Test title")).toBeInTheDocument();
      expect(screen.getByText("Test description")).toBeInTheDocument();
      expect(screen.getByText("Drawer body")).toBeInTheDocument();
    });
  });

  describe("open/close", () => {
    it("opens on trigger click and closes on DrawerClose click", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Close" }));
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    it("closes on Escape key", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.keyboard("{Escape}");
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    it("closes on overlay click", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      const overlay = document.querySelector(".bg-background-overlay-default");
      expect(overlay).toBeInTheDocument();
      await user.click(overlay as Element);
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    it("closes via the header close button", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Close drawer" }));
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    it("renders the header close button as a large secondary icon button", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const closeButton = screen.getByRole("button", { name: "Close drawer" });
      expect(closeButton).toHaveClass("size-8", "bg-buttons-secondary-default");
    });
  });

  describe("controlled mode", () => {
    it("respects controlled open state", () => {
      const onOpenChange = vi.fn();
      render(
        <Drawer open={true} onOpenChange={onOpenChange}>
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerContent aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
            <p>Controlled content</p>
          </DrawerContent>
        </Drawer>,
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Controlled content")).toBeInTheDocument();
    });

    it("calls onOpenChange when closing", async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(
        <Drawer open={true} onOpenChange={onOpenChange}>
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerContent aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
            <DrawerClose>Close</DrawerClose>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Close" }));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  describe("positions", () => {
    const positions: DrawerPosition[] = ["left", "right", "top", "bottom"];

    for (const position of positions) {
      it(`renders with position="${position}"`, async () => {
        const user = userEvent.setup();
        renderDrawer({ position });
        await user.click(screen.getByRole("button", { name: "Open drawer" }));
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });
    }

    it("applies right position classes by default", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("right-0");
    });

    it("applies left position classes", async () => {
      const user = userEvent.setup();
      renderDrawer({ position: "left" });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("left-0");
    });

    it("applies top position classes", async () => {
      const user = userEvent.setup();
      renderDrawer({ position: "top" });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("top-0");
    });

    it("applies bottom position classes", async () => {
      const user = userEvent.setup();
      renderDrawer({ position: "bottom" });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("bottom-0");
    });
  });

  describe("overlay", () => {
    it("renders overlay by default", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(document.querySelector(".bg-background-overlay-default")).toBeInTheDocument();
    });

    it("does not render overlay when overlay=false on root", async () => {
      const user = userEvent.setup();
      renderDrawer(undefined, { overlay: false });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(document.querySelector(".bg-background-overlay-default")).not.toBeInTheDocument();
    });

    it("does not render overlay when overlay=false on content", async () => {
      const user = userEvent.setup();
      renderDrawer({ overlay: false });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(document.querySelector(".bg-background-overlay-default")).not.toBeInTheDocument();
    });
  });

  describe("custom className", () => {
    it("applies custom className to content", async () => {
      const user = userEvent.setup();
      renderDrawer({ className: "custom-drawer" });
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toHaveClass("custom-drawer");
    });
  });

  describe("variants", () => {
    it("floats the menu variant clear of the edges on the modal surface", async () => {
      // The variant differs from `sheet` in shape only — inset and rounded on every
      // corner — so it keeps the modal background and stroke rather than the
      // lighter surface the trigger-anchored dropdown paints.
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open menu</DrawerTrigger>
          <DrawerContent position="bottom" variant="menu" aria-describedby={undefined}>
            <DrawerTitle>Revenue View</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open menu" }));
      const content = screen.getByRole("dialog");
      expect(content).toHaveClass(
        "bg-modal-background",
        "border-modal-stroke",
        "inset-x-4",
        "bottom-4",
        "rounded-lg",
        // Same blur as a sheet: the docs promise the two share the modal surface.
        "backdrop-blur-[4px]",
      );
      // `rounded-t-xs` is the class that is genuinely in the running: `SLIDE_CLASSES.bottom`
      // emits it for `position="bottom"`, and `rounded-lg` only wins by being merged
      // over it. A negative on `rounded-t-xl` would pass whatever happened here, since
      // only `SHEET_CLASSES` emits that and this is not a sheet.
      expect(content).not.toHaveClass("rounded-t-xs");
      expect(content).not.toHaveClass("w-full");
      expect(content).not.toHaveClass("inset-x-0");
    });

    it("emits the classes the menu variant overrides, on a plain bottom drawer", async () => {
      // Proves the negatives above are live rather than decorative: these are the
      // classes `position="bottom"` really does add, so if the merge ever stopped
      // stripping them for `menu` the assertions above would start failing.
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open plain</DrawerTrigger>
          <DrawerContent position="bottom" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open plain" }));
      const content = screen.getByRole("dialog");
      expect(content).toHaveClass("rounded-t-xs");
      expect(content).toHaveClass("w-full");
      expect(content).toHaveClass("inset-x-0");
    });

    it("lets the variant shadow win instead of the base shadow-lg", async () => {
      // tailwind-merge does not treat `shadow-blur-menu` as a box-shadow utility, so
      // it never deduped it against the base `shadow-lg` and `shadow-lg` won on
      // stylesheet order. Measured in a browser: the menu panel was painting
      // shadow-lg's `0 4px 8px -1px / 0 8px 22px -1px` rather than the menu token's
      // `0 6px 12px 0`. `shadow-lg` is now scoped to `panel`.
      const user = userEvent.setup();
      const { unmount } = render(
        <Drawer>
          <DrawerTrigger>Open menu</DrawerTrigger>
          <DrawerContent position="bottom" variant="menu" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open menu" }));
      expect(screen.getByRole("dialog")).toHaveClass("shadow-blur-menu");
      expect(screen.getByRole("dialog")).not.toHaveClass("shadow-lg");
      unmount();

      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toHaveClass("shadow-lg");
    });

    it("floats the modal variant 8px clear of the edges as the 440px V2 Modal", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="right" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Add Payout Method</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      const content = screen.getByRole("dialog");
      expect(content).toHaveClass(
        "bg-modal-background",
        "border-modal-stroke",
        "inset-y-2",
        "right-2",
        "h-auto",
        "max-w-110",
        "rounded-xl",
        "p-6",
        "shadow-blur-menu",
        "backdrop-blur-xs",
      );
      expect(content).not.toHaveClass("inset-y-0");
      expect(content).not.toHaveClass("right-0");
      expect(content).not.toHaveClass("h-full");
      expect(content).not.toHaveClass("max-w-sm");
      expect(content).not.toHaveClass("shadow-lg");
      expect(document.querySelector(".bg-background-overlay-heavy")).toBeInTheDocument();
    });

    it("floats the bottom modal 8px clear of both sides and the bottom, rounded on every corner", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="bottom" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Add Payout Method</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      const content = screen.getByRole("dialog");
      expect(content).toHaveClass(
        "bg-modal-background",
        "border-modal-stroke",
        "inset-x-2",
        "w-auto",
        "rounded-xl",
        "p-4",
      );
      expect(content).not.toHaveClass("inset-x-0");
      expect(content).not.toHaveClass("bottom-0");
      expect(content).not.toHaveClass("w-full");
      expect(content).not.toHaveClass("rounded-t-xs");
      expect(content).not.toHaveClass("max-w-110");
      expect(content).not.toHaveClass("p-6");
    });

    it("floats the top modal 8px clear of both sides and the top", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="top" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      const content = screen.getByRole("dialog");
      expect(content).toHaveClass("inset-x-2", "w-auto", "rounded-xl", "p-4");
      expect(content).not.toHaveClass("inset-x-0");
      expect(content).not.toHaveClass("top-0");
      expect(content).not.toHaveClass("w-full");
    });

    it("keeps a full-height bottom modal 8px short of the top edge", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="bottom" size="full" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      expect(screen.getByRole("dialog")).toHaveClass(
        "max-h-[calc(100%-1rem-env(safe-area-inset-bottom,0px))]",
      );
      expect(screen.getByRole("dialog")).not.toHaveClass("max-h-full");
    });

    it("keeps a full-height top modal clear of the top safe area too", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="top" size="full" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      expect(screen.getByRole("dialog")).toHaveClass(
        "max-h-[calc(100%-1rem-env(safe-area-inset-top,0px))]",
      );
    });

    it("insets a left modal from the left edge", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="left" variant="modal" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      expect(screen.getByRole("dialog")).toHaveClass("left-2");
      expect(screen.getByRole("dialog")).not.toHaveClass("left-0");
    });

    it("drops the header and footer padding inside a modal, which pads itself", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent position="right" variant="modal" aria-describedby={undefined}>
            <DrawerHeader data-testid="header">
              <DrawerTitle>Title</DrawerTitle>
            </DrawerHeader>
            <DrawerFooter data-testid="footer">
              <DrawerClose>Done</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      expect(screen.getByTestId("header")).toHaveClass("flex", "items-center");
      expect(screen.getByTestId("header")).not.toHaveClass("p-4");
      expect(screen.getByTestId("footer")).toHaveClass("flex", "flex-col");
      expect(screen.getByTestId("footer")).not.toHaveClass("p-4");
    });

    it("keeps the header and footer padding on every other variant", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open panel</DrawerTrigger>
          <DrawerContent aria-describedby={undefined}>
            <DrawerHeader data-testid="header">
              <DrawerTitle>Title</DrawerTitle>
            </DrawerHeader>
            <DrawerFooter data-testid="footer">
              <DrawerClose>Done</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open panel" }));
      expect(screen.getByTestId("header")).toHaveClass("p-4");
      expect(screen.getByTestId("footer")).toHaveClass("p-4");
    });

    it.each([
      "panel",
      "sheet",
      "menu",
    ] as const)("keeps the default overlay on the %s variant", async (variant) => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerContent position="bottom" variant={variant} aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(document.querySelector(".bg-background-overlay-default")).toBeInTheDocument();
      expect(document.querySelector(".bg-background-overlay-heavy")).not.toBeInTheDocument();
    });

    it("lets overlayProps.className win over the modal's heavy overlay", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open modal</DrawerTrigger>
          <DrawerContent
            position="right"
            variant="modal"
            overlayProps={{ className: "bg-background-overlay-light" }}
            aria-describedby={undefined}
          >
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open modal" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(document.querySelector(".bg-background-overlay-light")).toBeInTheDocument();
      expect(document.querySelector(".bg-background-overlay-heavy")).not.toBeInTheDocument();
    });

    it("gives menu and sheet the same blur, since only their shape differs", async () => {
      const user = userEvent.setup();
      const { unmount } = render(
        <Drawer>
          <DrawerTrigger>Open sheet</DrawerTrigger>
          <DrawerContent position="bottom" variant="sheet" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open sheet" }));
      expect(screen.getByRole("dialog")).toHaveClass("backdrop-blur-[4px]");
      unmount();

      render(
        <Drawer>
          <DrawerTrigger>Open menu</DrawerTrigger>
          <DrawerContent position="bottom" variant="menu" aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open menu" }));
      expect(screen.getByRole("dialog")).toHaveClass("backdrop-blur-[4px]");
    });
  });

  describe("ref forwarding", () => {
    it("forwards ref to DrawerContent", async () => {
      const ref = React.createRef<HTMLDivElement>();
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerContent ref={ref} aria-describedby={undefined}>
            <DrawerTitle>Title</DrawerTitle>
            <p>Content</p>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const user = userEvent.setup();
      const { container } = renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("renders title as an accessible heading", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      expect(screen.getByRole("heading", { name: "Test title" })).toBeInTheDocument();
    });

    it("renders description for screen readers", async () => {
      const user = userEvent.setup();
      render(
        <Drawer>
          <DrawerTrigger>Open drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerTitle>Title</DrawerTitle>
            <DrawerDescription>Accessible description</DrawerDescription>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Open drawer" }));
      const dialog = screen.getByRole("dialog");
      const description = screen.getByText("Accessible description");
      expect(dialog).toHaveAttribute("aria-describedby", description.id);
    });

    it("returns focus to trigger after closing", async () => {
      const user = userEvent.setup();
      renderDrawer();
      const trigger = screen.getByRole("button", { name: "Open drawer" });
      await user.click(trigger);
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.keyboard("{Escape}");
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
      expect(trigger).toHaveFocus();
    });
  });

  // Defends against the Android Chrome synthetic-click that can land on a
  // click-based Radix trigger at the end of a scroll-drag.
  describe("touch tap gate", () => {
    it("does not open on a drag-end synthetic click", () => {
      renderDrawer();
      const trigger = screen.getByRole("button", { name: "Open drawer" });
      fireEvent.pointerDown(trigger, {
        pointerType: "touch",
        pointerId: 1,
        clientX: 0,
        clientY: 0,
      });
      fireEvent.pointerMove(trigger, {
        pointerType: "touch",
        pointerId: 1,
        clientX: 0,
        clientY: 100,
      });
      fireEvent.pointerUp(trigger, {
        pointerType: "touch",
        pointerId: 1,
        clientX: 0,
        clientY: 100,
      });
      fireEvent.click(trigger);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("drag to dismiss", () => {
    function dragDown(element: HTMLElement, distance: number) {
      vi.spyOn(element, "getBoundingClientRect").mockReturnValue({ height: 400 } as DOMRect);
      vi.useFakeTimers();
      fireEvent.pointerDown(element, { pointerId: 1, button: 0, clientX: 0, clientY: 0 });
      vi.advanceTimersByTime(200);
      fireEvent.pointerMove(element, { pointerId: 1, clientX: 0, clientY: distance });
      vi.advanceTimersByTime(200);
      fireEvent.pointerUp(element, { pointerId: 1, clientX: 0, clientY: distance });
      vi.useRealTimers();
    }

    it("closes a bottom drawer dragged past the threshold", async () => {
      const onOpenChange = vi.fn();
      render(
        <Drawer open onOpenChange={onOpenChange}>
          <DrawerContent position="bottom" aria-describedby={undefined}>
            <DrawerTitle>Sheet</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("does not close a side drawer on a downward drag", () => {
      const onOpenChange = vi.fn();
      render(
        <Drawer open onOpenChange={onOpenChange}>
          <DrawerContent position="right" aria-describedby={undefined}>
            <DrawerTitle>Panel</DrawerTitle>
          </DrawerContent>
        </Drawer>,
      );
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });

  describe("stacking", () => {
    it("puts a drawer's overlay and panel on one stacking level, so a drawer opened later lands on top", async () => {
      const user = userEvent.setup();
      render(
        <Drawer defaultOpen>
          <DrawerContent aria-describedby={undefined}>
            <DrawerTitle>First</DrawerTitle>
            <Drawer>
              <DrawerTrigger>Open second</DrawerTrigger>
              <DrawerContent aria-describedby={undefined}>
                <DrawerTitle>Second</DrawerTitle>
              </DrawerContent>
            </Drawer>
          </DrawerContent>
        </Drawer>,
      );
      const first = screen.getByRole("dialog", { name: "First" });
      await user.click(screen.getByRole("button", { name: "Open second" }));
      const second = screen.getByRole("dialog", { name: "Second" });
      const secondOverlay = second.previousElementSibling as HTMLElement;
      expect(secondOverlay).toHaveAttribute("data-state", "open");
      expect(secondOverlay.style.zIndex).toBe(first.style.zIndex);
      expect(second.style.zIndex).toBe(first.style.zIndex);
      expect(
        first.compareDocumentPosition(secondOverlay) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("views", () => {
    function TwoStepSheet() {
      const [step, setStep] = React.useState(0);
      return (
        <Drawer defaultOpen>
          <DrawerContent position="bottom" variant="sheet" step={step} aria-describedby={undefined}>
            <DrawerHeader onBack={step > 0 ? () => setStep(0) : undefined}>
              <DrawerTitle>{step === 0 ? "Tags" : "Tag options"}</DrawerTitle>
            </DrawerHeader>
            {step === 0 && (
              <button type="button" onClick={() => setStep(1)}>
                Tag options
              </button>
            )}
          </DrawerContent>
        </Drawer>
      );
    }

    const view = () => document.querySelector("[data-morph-panel] > [data-direction]");

    it("turns the sheet into a deeper view in place and back", async () => {
      const user = userEvent.setup();
      render(<TwoStepSheet />);
      await user.click(screen.getByRole("button", { name: "Tag options" }));
      expect(screen.getAllByRole("dialog")).toHaveLength(1);
      expect(screen.getByRole("dialog", { name: "Tag options" })).toBeInTheDocument();
      expect(view()).toHaveAttribute("data-direction", "forward");
      await user.click(screen.getByRole("button", { name: "Go back" }));
      expect(screen.getByRole("dialog", { name: "Tags" })).toBeInTheDocument();
      expect(view()).toHaveAttribute("data-direction", "back");
    });

    it("keeps a drawer without a step as it is", async () => {
      const user = userEvent.setup();
      renderDrawer();
      await user.click(screen.getByText("Open drawer"));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(document.querySelector("[data-morph-panel]")).toBeNull();
    });
  });

  describe("header back button", () => {
    it("shows a back button that calls onBack, labelled by backLabel", async () => {
      const user = userEvent.setup();
      const onBack = vi.fn();
      render(
        <Drawer defaultOpen>
          <DrawerContent aria-describedby={undefined}>
            <DrawerHeader onBack={onBack} backLabel="Back to tags">
              <DrawerTitle>Edit tag</DrawerTitle>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>,
      );
      await user.click(screen.getByRole("button", { name: "Back to tags" }));
      expect(onBack).toHaveBeenCalledTimes(1);
    });

    it("has no back button without onBack", () => {
      render(
        <Drawer defaultOpen>
          <DrawerContent aria-describedby={undefined}>
            <DrawerHeader>
              <DrawerTitle>Tags</DrawerTitle>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>,
      );
      expect(screen.getByRole("button", { name: "Close drawer" })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Go back" })).toBeNull();
    });
  });
});
