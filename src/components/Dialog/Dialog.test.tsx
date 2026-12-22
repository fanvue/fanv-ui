import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Button } from "../Button/Button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";
import { CHROME } from "./dialogChrome";

function renderDialog(
  contentProps?: Partial<React.ComponentPropsWithoutRef<typeof DialogContent>>,
  headerProps?: Partial<React.ComponentPropsWithoutRef<typeof DialogHeader>>,
) {
  return render(
    <Dialog defaultOpen>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent {...contentProps}>
        <DialogHeader {...headerProps}>
          <DialogTitle>Test Dialog</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Dialog description text</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  );
}

describe("Dialog", () => {
  describe("API", () => {
    it("renders dialog content when defaultOpen", () => {
      renderDialog();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("Test Dialog")).toBeInTheDocument();
    });

    it("renders description text", () => {
      renderDialog();
      expect(screen.getByText("Dialog description text")).toBeInTheDocument();
    });

    it("closes when close button is clicked", async () => {
      const user = userEvent.setup();
      renderDialog();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Close" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("closes when Cancel button is clicked", async () => {
      const user = userEvent.setup();
      renderDialog();
      await user.click(screen.getByRole("button", { name: "Cancel" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("opens when trigger is clicked", async () => {
      const user = userEvent.setup();
      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Trigger Test</DialogTitle>
            </DialogHeader>
            <DialogBody>Content</DialogBody>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Open" }));
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });

    it("calls onBack when back button is clicked", async () => {
      const onBack = vi.fn();
      const user = userEvent.setup();
      renderDialog({}, { onBack });
      await user.click(screen.getByRole("button", { name: "Go back" }));
      expect(onBack).toHaveBeenCalledOnce();
    });

    it("hides close button when showClose is false", () => {
      renderDialog({}, { showClose: false });
      expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    });

    it("top-aligns header buttons so the close button tracks the title's first line", () => {
      renderDialog();
      const header = screen.getByRole("button", { name: "Close" }).parentElement;
      expect(header).toHaveClass("items-start");
      expect(header).not.toHaveClass("items-center");
    });

    it("runs the description prop full width below the title and close row", () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader description="You can add them again anytime." className="custom-row">
              <DialogTitle>Remove a friend</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const header = screen.getByRole("button", { name: "Close" }).parentElement;
      const description = screen.getByText("You can add them again anytime.");
      expect(header).toHaveClass("custom-row", "flex-wrap");
      expect(header).toContainElement(screen.getByText("Remove a friend"));
      expect(description.parentElement).toBe(header);
      expect(description).toHaveClass("basis-full");
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "You can add them again anytime.",
      );
    });

    it("hides the description prop with the header", () => {
      render(
        <Dialog defaultOpen>
          <DialogContent aria-describedby={undefined}>
            <DialogHeader description="You can add them again anytime." hidden>
              <DialogTitle>Remove a friend</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByText("You can add them again anytime.")).not.toBeVisible();
    });

    it("warns when the description prop and a DialogDescription child are both passed", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader description="You can add them again anytime.">
              <DialogTitle>Remove a friend</DialogTitle>
              <DialogDescription>Extra note</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("DialogHeader: pass the description"),
      );
      warn.mockRestore();
    });

    it("does not warn for a description prop on its own", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader description="You can add them again anytime.">
              <DialogTitle>Remove a friend</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining("DialogHeader: pass the description"),
      );
      warn.mockRestore();
    });

    it("keeps description children beside the close button", () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader showClose={false}>
              <DialogTitle className="sr-only">Share</DialogTitle>
              <DialogDescription>Pick who can see this</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const titleColumn = screen.getByText("Share").parentElement;
      expect(titleColumn).toContainElement(screen.getByText("Pick who can see this"));
      expect(titleColumn).not.toHaveClass("py-1");
    });

    it("keeps a title-only header row unchanged", () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader className="items-center">
              <DialogTitle>Settings</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const titleColumn = screen.getByText("Settings").parentElement;
      expect(titleColumn).not.toHaveClass("py-1");
      expect(titleColumn?.parentElement).toHaveClass("items-center");
      expect(titleColumn?.parentElement).toContainElement(
        screen.getByRole("button", { name: "Close" }),
      );
    });

    it("keeps the close button mounted when the description appears", () => {
      const { rerender } = render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Remove a friend</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const closeButton = screen.getByRole("button", { name: "Close" });
      closeButton.focus();
      rerender(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader description="You can add them again anytime.">
              <DialogTitle>Remove a friend</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByText("You can add them again anytime.")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Close" })).toBe(closeButton);
      expect(closeButton).toHaveFocus();
    });

    it("keeps composed header content beside the close button", () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="sr-only">Search dialog</DialogTitle>
              <input aria-label="Search" />
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const closeRow = screen.getByRole("button", { name: "Close" }).parentElement;
      expect(closeRow).toContainElement(screen.getByRole("textbox", { name: "Search" }));
    });

    it("centres the header with the graphic above the title when graphic is set", () => {
      renderDialog({}, { onBack: () => {}, graphic: <svg role="img" aria-label="Shield" /> });
      const graphic = screen.getByRole("img", { name: "Shield" });
      const title = screen.getByRole("heading", { name: "Test Dialog" });
      const header = graphic.closest("[data-layout='graphic']");
      expect(header).toHaveClass("items-center", "text-center");
      expect(header).toContainElement(title);
      expect(graphic.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      expect(screen.getByRole("button", { name: "Go back" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    });

    it("calls onBack and closes the dialog from the graphic header buttons", async () => {
      const onBack = vi.fn();
      const user = userEvent.setup();
      renderDialog({}, { onBack, graphic: <svg role="img" aria-label="Shield" /> });
      await user.click(screen.getByRole("button", { name: "Go back" }));
      expect(onBack).toHaveBeenCalledOnce();
      await user.click(screen.getByRole("button", { name: "Close" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("keeps close on the right of the graphic header when there is no back button", () => {
      renderDialog({}, { graphic: <svg role="img" aria-label="Shield" /> });
      const close = screen.getByRole("button", { name: "Close" });
      const row = close.parentElement;
      expect(row?.lastElementChild).toBe(close);
      expect(row?.firstElementChild?.tagName).toBe("SPAN");
      expect(screen.queryByRole("button", { name: "Go back" })).not.toBeInTheDocument();
    });

    it("drops the button row from the graphic header when there are no buttons", () => {
      renderDialog({}, { showClose: false, graphic: <svg role="img" aria-label="Shield" /> });
      const graphic = screen.getByRole("img", { name: "Shield" });
      const slot = graphic.closest("[data-slot='dialog-graphic']");
      expect(slot?.parentElement?.firstElementChild).toBe(slot);
      expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    });

    it("keeps the side-by-side header when graphic is not set", () => {
      renderDialog();
      const header = screen.getByRole("button", { name: "Close" }).parentElement;
      expect(header).not.toHaveAttribute("data-layout", "graphic");
      expect(header).toContainElement(screen.getByRole("heading", { name: "Test Dialog" }));
    });

    it("renders the description prop below the title in the graphic header", () => {
      renderDialog(
        {},
        { graphic: <svg role="img" aria-label="Shield" />, description: "Log in with your face." },
      );
      const title = screen.getByRole("heading", { name: "Test Dialog" });
      const description = screen.getByText("Log in with your face.");
      expect(title.parentElement).toContainElement(description);
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        expect.stringContaining("Log in with your face."),
      );
    });

    it("applies custom className to content", () => {
      renderDialog({ className: "custom-dialog" });
      expect(document.querySelector(".custom-dialog")).toBeInTheDocument();
    });

    it("forwards ref to content", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <Dialog defaultOpen>
          <DialogContent ref={ref}>
            <DialogHeader>
              <DialogTitle>Ref Test</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("applies size classes", () => {
      const { rerender } = render(
        <Dialog defaultOpen>
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Small</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog").className).toContain("sm:max-w-[400px]");

      rerender(
        <Dialog defaultOpen>
          <DialogContent size="lg">
            <DialogHeader>
              <DialogTitle>Large</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog").className).toContain("sm:max-w-[600px]");
    });

    it("fills the viewport with no chrome when size is full", () => {
      renderDialog({ size: "full" });
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("w-screen");
      expect(dialog).toHaveClass("h-[var(--visual-viewport-h,100dvh)]");
      expect(dialog).not.toHaveClass("border-modal-stroke");
      expect(dialog).not.toHaveClass("bg-modal-background");
      expect(dialog).toHaveClass("bg-background-primary");
      expect(dialog).not.toHaveClass("rounded-t-xl");
      expect(dialog).not.toHaveClass("p-4");
      expect(dialog).not.toHaveClass("sm:max-w-[440px]");
      expect(document.querySelector('[data-slot="dialog-handle"]')).not.toBeInTheDocument();
    });

    it("applies v2 surface treatment", () => {
      renderDialog();
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("rounded-t-xl");
      expect(dialog).toHaveClass("sm:rounded-lg");
      expect(dialog).toHaveClass("inset-x-0");
      expect(dialog).toHaveClass("w-full");
      expect(dialog).toHaveClass("border-modal-stroke");
      expect(dialog).toHaveClass("bg-modal-background");
      expect(dialog).toHaveClass("shadow-blur-menu");
      expect(dialog).toHaveClass("backdrop-blur-[4px]");
    });

    it("renders the mobile sheet handle by default", () => {
      renderDialog();
      expect(document.querySelector('[data-slot="dialog-handle"]')).toBeInTheDocument();
    });

    it("hides the mobile sheet handle when showMobileHandle is false", () => {
      renderDialog({ showMobileHandle: false });
      expect(document.querySelector('[data-slot="dialog-handle"]')).not.toBeInTheDocument();
    });

    it("renders as a floating card anchored 8px from the bottom on mobile when mobilePresentation is card", () => {
      renderDialog({ mobilePresentation: "card" });
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("inset-x-2");
      expect(dialog).toHaveClass("bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px))]");
      expect(dialog).toHaveClass("rounded-xl");
      expect(dialog).toHaveClass("p-4");
      expect(dialog).not.toHaveClass("top-1/2");
      expect(dialog).not.toHaveClass("bottom-0");
      expect(dialog).not.toHaveClass("rounded-t-xl");
      expect(document.querySelector('[data-slot="dialog-handle"]')).not.toBeInTheDocument();
    });

    it("fills the screen below sm as a page when mobilePresentation is fullscreen", () => {
      renderDialog({ mobilePresentation: "fullscreen", size: "md" });
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass(
        "inset-x-0",
        "h-[var(--visual-viewport-h,100dvh)]",
        "w-screen",
        "bg-background-primary",
        "px-4",
        "pt-[calc(1rem+env(safe-area-inset-top,0px))]",
        "pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]",
      );
      for (const mobileClass of [
        "rounded-t-xl",
        "rounded-xl",
        "bottom-0",
        "dialog-max-h-dynamic",
      ]) {
        expect(dialog).not.toHaveClass(mobileClass);
      }
      expect(document.querySelector('[data-slot="dialog-handle"]')).not.toBeInTheDocument();
    });

    it("is the card at its size from sm up when mobilePresentation is fullscreen", () => {
      renderDialog({ mobilePresentation: "fullscreen", size: "md" });
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass(
        "sm:h-auto",
        "sm:w-full",
        "sm:rounded-lg",
        "sm:p-6",
        "sm:max-w-[440px]",
        "sm:dialog-max-h-dynamic",
      );
    });

    it.each(
      Object.entries(CHROME),
    )("keeps the %s accent's chrome to sm up when mobilePresentation is fullscreen", (accent, chrome) => {
      renderDialog({
        mobilePresentation: "fullscreen",
        accent: accent as keyof typeof CHROME,
      });
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass(...chrome.sm.split(" "));
      for (const mobileClass of chrome.all.split(" ")) {
        expect(dialog).not.toHaveClass(mobileClass);
      }
    });

    it("puts the chrome on the card only when a fullscreen dialog has an aside", () => {
      renderDialog({ mobilePresentation: "fullscreen", aside: <p>Step list</p> });
      const dialog = screen.getByRole("dialog");
      const card = dialog.querySelector('[data-slot="dialog-card"]');
      expect(card).toHaveClass(...CHROME.default.sm.split(" "));
      for (const frameClass of [
        ...CHROME.default.sm.split(" "),
        ...CHROME.default.maxSm.split(" "),
      ]) {
        expect(dialog).not.toHaveClass(frameClass);
      }
      expect(dialog).toHaveClass("px-4", "bg-background-primary");
    });

    // ENG-12221: iOS in-app browsers (e.g. Instagram) report a `vh` taller than
    // the actually-visible viewport, so a static `max-h-[85vh]` squishes/clips
    // dialog content. `dialog-max-h-dynamic` (base.css) declares `max-height`
    // twice in one rule — `85vh` then `85dvh` — so unsupported-unit browsers keep
    // the `vh` fallback while modern browsers use the accurate `dvh` value.
    it("uses the dynamic-viewport-height utility on all mobile presentations", () => {
      const { rerender } = renderDialog();
      expect(screen.getByRole("dialog")).toHaveClass("dialog-max-h-dynamic");

      rerender(
        <Dialog defaultOpen>
          <DialogContent mobilePresentation="card">
            <DialogHeader>
              <DialogTitle>Card</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog")).toHaveClass("dialog-max-h-dynamic");
    });

    it("pads the bottom sheet for the safe-area inset", () => {
      renderDialog();
      expect(screen.getByRole("dialog")).toHaveClass(
        "pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
      );
    });

    it("does not pad the floating card for the safe-area inset", () => {
      renderDialog({ mobilePresentation: "card" });
      expect(screen.getByRole("dialog")).not.toHaveClass(
        "pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
      );
    });

    it("supports controlled open state", async () => {
      const onOpenChange = vi.fn();
      const user = userEvent.setup();
      render(
        <Dialog open onOpenChange={onOpenChange}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Controlled</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Close" }));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("suppresses overlay when overlay={false}", () => {
      const { baseElement } = renderDialog({ overlay: false });
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(baseElement.querySelector(".bg-background-overlay-default")).not.toBeInTheDocument();
    });

    it("forwards overlayProps to the overlay", () => {
      const { baseElement } = renderDialog({
        overlayProps: { className: "backdrop-blur-xl" },
      });
      const overlay = baseElement.querySelector(".bg-background-overlay-default");
      expect(overlay).toHaveClass("backdrop-blur-xl");
    });

    it("animates the panel and overlay out when it closes", () => {
      const { baseElement } = renderDialog();
      expect(screen.getByRole("dialog")).toHaveClass(
        "data-[state=closed]:animate-out",
        "data-[state=closed]:slide-out-to-bottom-full",
      );
      expect(baseElement.querySelector(".bg-background-overlay-default")).toHaveClass(
        "data-[state=closed]:animate-out",
      );
    });

    it("ignores pointer input on the panel while it closes", () => {
      renderDialog({ style: { pointerEvents: "auto" } });
      expect(screen.getByRole("dialog")).toHaveClass("data-[state=closed]:pointer-events-none!");
    });

    it("renders inline when portal is false", () => {
      render(
        <div data-testid="dialog-host">
          <Dialog defaultOpen>
            <DialogContent portal={false}>
              <DialogHeader>
                <DialogTitle>Inline Dialog</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>,
      );
      const host = screen.getByTestId("dialog-host");
      expect(host).toContainElement(screen.getByRole("dialog"));
    });

    it("portals to document body by default", () => {
      render(
        <div data-testid="dialog-host">
          <Dialog defaultOpen>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Portaled Dialog</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>,
      );
      const host = screen.getByTestId("dialog-host");
      expect(host).not.toContainElement(screen.getByRole("dialog"));
    });

    it("shows back button automatically when onBack is provided", () => {
      renderDialog({}, { onBack: vi.fn() });
      expect(screen.getByRole("button", { name: "Go back" })).toBeInTheDocument();
    });
  });

  describe("DialogOverlay variant", () => {
    it("dims and blurs the page when heavy", () => {
      renderDialog({ overlayProps: { variant: "heavy" } });

      const overlay = document.querySelector('[data-variant="heavy"]');
      expect(overlay).toHaveClass("bg-background-overlay-heavy", "backdrop-blur-[20px]");
      expect(overlay).not.toHaveClass("bg-background-overlay-default");
    });

    it("keeps the standard dim by default", () => {
      renderDialog();

      const overlay = document.querySelector("[data-variant]");
      expect(overlay).toHaveAttribute("data-variant", "default");
      expect(overlay).toHaveClass("bg-background-overlay-default");
      expect(overlay).not.toHaveClass("bg-background-overlay-heavy");
      expect(overlay).not.toHaveClass("backdrop-blur-[20px]");
    });

    it("merges overlayProps.className on top of the heavy variant", () => {
      renderDialog({ overlayProps: { variant: "heavy", className: "bg-black/80" } });

      const overlay = document.querySelector('[data-variant="heavy"]');
      expect(overlay).toHaveClass("bg-black/80", "backdrop-blur-[20px]");
      expect(overlay).not.toHaveClass("bg-background-overlay-heavy");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = renderDialog();
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations with a graphic header", async () => {
      renderDialog({}, { graphic: <svg role="img" aria-label="Shield" /> });
      expect(await axe(document.body)).toHaveNoViolations();
    });

    it("has no accessibility violations with an aside", async () => {
      renderDialog({ aside: <p>Items in this flow</p>, asideLabel: "Items in this flow" });
      expect(await axe(document.body)).toHaveNoViolations();
    });

    it("has accessible dialog role", () => {
      renderDialog();
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
    });

    it("labels dialog with title", () => {
      renderDialog();
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAccessibleName("Test Dialog");
    });

    it("describes dialog with description", () => {
      renderDialog();
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAccessibleDescription("Dialog description text");
    });

    it("closes on Escape key", async () => {
      const user = userEvent.setup();
      renderDialog();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      await user.keyboard("{Escape}");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("traps focus within the dialog", async () => {
      const user = userEvent.setup();
      renderDialog();
      const dialog = screen.getByRole("dialog");
      // Tab through interactive elements and verify focus stays within the dialog
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
      // After cycling through all focusable elements, focus should still be inside
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
  });

  describe("DialogHeader actions", () => {
    it("renders the actions before the close button", () => {
      renderDialog(undefined, { actions: <Button>Schedule with Agent</Button> });

      const action = screen.getByRole("button", { name: "Schedule with Agent" });
      const close = screen.getByRole("button", { name: "Close" });
      expect(action.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("puts the actions before the close button, above the graphic, in a graphic header", () => {
      renderDialog(undefined, {
        actions: <Button>Schedule with Agent</Button>,
        graphic: <svg role="img" aria-label="Shield" />,
      });

      const action = screen.getByRole("button", { name: "Schedule with Agent" });
      const close = screen.getByRole("button", { name: "Close" });
      const graphic = screen.getByRole("img", { name: "Shield" });
      expect(action.closest("[data-layout='graphic']")).toBe(
        graphic.closest("[data-layout='graphic']"),
      );
      expect(action.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(
        close.compareDocumentPosition(graphic) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("keeps the actions on the title row, above a description", () => {
      renderDialog(undefined, {
        actions: <Button>Schedule with Agent</Button>,
        description: "Posts go out when you schedule them",
      });

      const action = screen.getByRole("button", { name: "Schedule with Agent" });
      const close = screen.getByRole("button", { name: "Close" });
      const description = screen.getByText("Posts go out when you schedule them");
      expect(action.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(
        close.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("orders back, title, actions and close", () => {
      renderDialog(undefined, { onBack: () => {}, actions: <Button>Schedule with Agent</Button> });

      const back = screen.getByRole("button", { name: "Go back" });
      const title = screen.getByText("Test Dialog");
      const action = screen.getByRole("button", { name: "Schedule with Agent" });
      const close = screen.getByRole("button", { name: "Close" });
      expect(back.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(title.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(action.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("keeps the actions in the top row of a graphic header with a description", () => {
      renderDialog(undefined, {
        actions: <Button>Schedule with Agent</Button>,
        graphic: <svg role="img" aria-label="Shield" />,
        description: "Posts go out when you schedule them",
      });

      const action = screen.getByRole("button", { name: "Schedule with Agent" });
      const graphic = screen.getByRole("img", { name: "Shield" });
      const description = screen.getByText("Posts go out when you schedule them");
      expect(
        action.compareDocumentPosition(graphic) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        graphic.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("shows the actions without a close button when showClose is false", () => {
      renderDialog(undefined, { showClose: false, actions: <Button>Schedule with Agent</Button> });

      expect(screen.getByRole("button", { name: "Schedule with Agent" })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    });

    it("renders nothing for a falsy actions value, not a stray 0", () => {
      renderDialog(undefined, { actions: 0 });

      const close = screen.getByRole("button", { name: "Close" });
      expect(close.parentElement).not.toHaveTextContent("0");
      expect(screen.getByText("Test Dialog")).toBeInTheDocument();
    });
  });

  // Defends against the Android Chrome synthetic-click that can land on a
  // click-based Radix trigger at the end of a scroll-drag.
  describe("touch tap gate", () => {
    it("does not open on a drag-end synthetic click", () => {
      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Test</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );
      const trigger = screen.getByRole("button", { name: "Open" });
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

  describe("DialogContent accent", () => {
    it("draws the v2 Create Post card: Surface Primary with the AI modal stroke", () => {
      renderDialog({ accent: "ai" });

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("fv-ai-modal-stroke", "overflow-hidden");
      expect(dialog.className).not.toMatch(/overflow-visible/);
      expect(dialog).not.toHaveClass("border-modal-stroke");
      expect(dialog).not.toHaveClass("bg-modal-background");
      expect(dialog).not.toHaveClass("shadow-blur-menu");
    });

    it("uses the modal border by default", () => {
      renderDialog();

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass(
        "border-modal-stroke",
        "bg-modal-background",
        "shadow-blur-menu",
        "backdrop-blur-[4px]",
      );
      expect(dialog).not.toHaveClass("fv-ai-modal-stroke");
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

    function renderControlled(mobilePresentation: "sheet" | "card", size?: "full") {
      const onOpenChange = vi.fn();
      render(
        <Dialog open onOpenChange={onOpenChange}>
          <DialogContent
            mobilePresentation={mobilePresentation}
            size={size}
            aria-describedby={undefined}
          >
            <DialogTitle>Sheet</DialogTitle>
          </DialogContent>
        </Dialog>,
      );
      return onOpenChange;
    }

    it("closes a mobile sheet dragged past the threshold", () => {
      const onOpenChange = renderControlled("sheet");
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("snaps a mobile sheet back on a short drag", () => {
      const onOpenChange = renderControlled("sheet");
      dragDown(screen.getByRole("dialog"), 40);
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("does not drag the card presentation", () => {
      const onOpenChange = renderControlled("card");
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("does not drag when size is full", () => {
      const onOpenChange = renderControlled("sheet", "full");
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("does not drag at the desktop breakpoint", () => {
      vi.stubGlobal("matchMedia", (query: string) => ({
        matches: !query.includes("max-width"),
        addEventListener: () => {},
        removeEventListener: () => {},
      }));
      const onOpenChange = renderControlled("sheet");
      dragDown(screen.getByRole("dialog"), 150);
      expect(onOpenChange).not.toHaveBeenCalled();
      vi.unstubAllGlobals();
    });
  });

  describe("DialogContent aside", () => {
    it("names the aside landmark with asideLabel", () => {
      renderDialog({
        aside: <p>Step list</p>,
        asideLabel: "Posts in this session",
      });

      const aside = screen.getByRole("complementary", {
        name: "Posts in this session",
      });
      expect(aside).toHaveTextContent("Step list");
    });

    it.each([
      ["md", "min-[1360px]:flex", "min-[1440px]:flex"],
      ["lg", "min-[1440px]:flex", "min-[1360px]:flex"],
    ] as const)("shows a %s card's aside only where it fits beside the card", (size, shown, other) => {
      renderDialog({ aside: <p>Step list</p>, size });

      const aside = screen.getByRole("dialog").querySelector('[data-slot="dialog-aside"]');
      expect(aside).toHaveClass("hidden", shown);
      expect(aside).not.toHaveClass(other);
    });

    it.each([
      ["sm", "min-[1360px]:hidden"],
      ["md", "min-[1360px]:hidden"],
      ["lg", "min-[1440px]:hidden"],
    ] as const)("ends a %s card with the aside fallback, hidden where the aside shows", (size, hidden) => {
      const onOpenList = vi.fn();
      renderDialog({
        size,
        aside: <p>Step list</p>,
        asideFallback: (
          <button type="button" className="flex" onClick={onOpenList}>
            Open the step list
          </button>
        ),
      });

      const card = screen.getByRole("dialog").querySelector('[data-slot="dialog-card"]');
      const fallback = screen.getByRole("button", { name: "Open the step list" });
      expect(card?.lastElementChild).toBe(fallback);
      expect(fallback).toHaveAttribute("data-slot", "dialog-aside-fallback");
      expect(fallback).toHaveClass("flex", hidden);
      fireEvent.click(fallback);
      expect(onOpenList).toHaveBeenCalledTimes(1);
    });

    it("ignores the aside fallback without an aside", () => {
      renderDialog({ asideFallback: <button type="button">Open the step list</button> });

      expect(screen.getByText("Test Dialog")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Open the step list" })).not.toBeInTheDocument();
    });

    it("docks the aside fallback to the bottom edge of a fullscreen dialog below sm", () => {
      renderDialog({
        mobilePresentation: "fullscreen",
        aside: <p>Step list</p>,
        asideFallback: <button type="button">Open the step list</button>,
      });

      const dialog = screen.getByRole("dialog");
      expect(screen.getByRole("button", { name: "Open the step list" })).toHaveClass(
        "max-sm:-mx-4",
        "max-sm:mt-auto",
        "max-sm:rounded-t-lg",
        "max-sm:bg-surface-primary",
        "max-sm:pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]",
      );
      expect(dialog).toHaveClass("pb-0", "px-4");
      expect(dialog).not.toHaveClass("pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]");
    });

    it("overrides a card-styled fallback's own corners, shadow and bottom margin when it docks", () => {
      renderDialog({
        mobilePresentation: "fullscreen",
        aside: <p>Step list</p>,
        asideFallback: (
          <button type="button" className="mb-2 rounded-sm shadow-md">
            Open the step list
          </button>
        ),
      });

      expect(screen.getByRole("button", { name: "Open the step list" })).toHaveClass(
        "rounded-sm",
        "max-sm:rounded-t-lg",
        "max-sm:rounded-b-none",
        "max-sm:shadow-none",
        "max-sm:mb-0",
      );
    });

    it("resets a full-width, fixed-height fallback's size when it docks", () => {
      renderDialog({
        mobilePresentation: "fullscreen",
        aside: <p>Step list</p>,
        asideFallback: (
          <button type="button" className="h-12 w-full">
            Open the step list
          </button>
        ),
      });

      expect(screen.getByRole("button", { name: "Open the step list" })).toHaveClass(
        "h-12",
        "w-full",
        "max-sm:w-auto",
        "max-sm:max-w-none",
        "max-sm:h-auto",
        "max-sm:self-stretch",
      );
    });

    it("leaves the aside fallback in the card on a mobile sheet", () => {
      renderDialog({
        aside: <p>Step list</p>,
        asideFallback: <button type="button">Open the step list</button>,
      });

      const fallback = screen.getByRole("button", { name: "Open the step list" });
      expect(fallback).toHaveClass("min-[1360px]:hidden");
      expect(fallback).not.toHaveClass("max-sm:-mx-4");
      expect(screen.getByRole("dialog")).toHaveClass(
        "pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
      );
    });

    it("renders the aside inside the dialog, next to the card", () => {
      renderDialog({ aside: <p>Step list</p> });

      const dialog = screen.getByRole("dialog");
      expect(within(dialog).getByText("Step list")).toBeInTheDocument();
      expect(within(dialog).getByText("Test Dialog")).toBeInTheDocument();
      expect(dialog.querySelector('[data-slot="dialog-card"]')).toContainElement(
        screen.getByText("Test Dialog"),
      );
      expect(dialog.querySelector('[data-slot="dialog-aside"]')).toContainElement(
        screen.getByText("Step list"),
      );
    });

    it("keeps the dialog open when the aside is clicked", async () => {
      const onOpenChange = vi.fn();
      render(
        <Dialog defaultOpen onOpenChange={onOpenChange}>
          <DialogContent aside={<button type="button">Post 2</button>}>
            <DialogHeader>
              <DialogTitle>Test Dialog</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>,
      );

      await userEvent.click(screen.getByRole("button", { name: "Post 2" }));

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalledWith(false);
    });

    it("puts className on the card when there is an aside", () => {
      renderDialog({ aside: <p>Step list</p>, className: "custom-card" });

      const dialog = screen.getByRole("dialog");
      expect(dialog).not.toHaveClass("custom-card");
      expect(dialog.querySelector('[data-slot="dialog-card"]')).toHaveClass("custom-card");
    });

    it("hangs the aside off the card's right edge, so the card stays centred", () => {
      renderDialog({ aside: <p>Step list</p> });

      const aside = screen.getByRole("dialog").querySelector('[data-slot="dialog-aside"]');
      expect(aside).toHaveClass("absolute", "top-0", "left-full", "ml-10", "w-[370px]");
      expect(aside).toHaveClass("bg-surface-primary", "border-border-primary");
      expect(screen.getByRole("dialog")).toHaveClass("sm:w-max");
    });

    it("animates the steps inside the card, leaving the aside out of the step panel", () => {
      renderDialog({ aside: <p>Posts in this session</p>, step: 0 });

      const card = document.querySelector("[data-slot='dialog-card']");
      const panel = document.querySelector("[data-morph-panel]");
      expect(panel).not.toBeNull();
      expect(card?.contains(panel)).toBe(true);
      expect(panel?.contains(screen.getByText("Test Dialog"))).toBe(true);
      expect(panel?.contains(screen.getByText("Posts in this session"))).toBe(false);
    });

    it("keeps the card clipping with the ai accent, so steps stay inside it", () => {
      renderDialog({ aside: <p>Posts in this session</p>, accent: "ai", step: 0 });

      const card = document.querySelector("[data-slot='dialog-card']") as HTMLElement;
      expect(card).toHaveClass("sm:fv-ai-modal-stroke", "sm:overflow-hidden");
      expect(card.className).not.toMatch(/overflow-visible/);
      expect(card.contains(document.querySelector("[data-morph-panel]"))).toBe(true);
    });

    it("puts the accent chrome on the card from sm up and on the frame below sm", () => {
      renderDialog({ aside: <p>Items in this flow</p>, accent: "ai" });

      const frame = screen.getByRole("dialog");
      const card = document.querySelector("[data-slot='dialog-card']") as HTMLElement;
      expect(card).toHaveClass("sm:fv-ai-modal-stroke");
      expect(card).not.toHaveClass("max-sm:fv-ai-modal-stroke");
      expect(frame).toHaveClass("max-sm:fv-ai-modal-stroke");
      expect(frame).not.toHaveClass("sm:fv-ai-modal-stroke");
      expect(frame).not.toHaveClass("fv-ai-modal-stroke");
    });

    it("ignores the aside when the size is full", () => {
      renderDialog({ aside: <p>Step list</p>, size: "full" });

      expect(screen.getByText("Test Dialog")).toBeInTheDocument();
      expect(screen.queryByText("Step list")).not.toBeInTheDocument();
    });
  });

  describe("size attribute", () => {
    it("exposes its size as data-size", () => {
      renderDialog({ size: "full" });
      expect(screen.getByRole("dialog")).toHaveAttribute("data-size", "full");
    });
  });

  describe("views", () => {
    function TwoStepDialog() {
      const [step, setStep] = React.useState(0);
      return (
        <Dialog defaultOpen>
          <DialogContent step={step} aria-describedby={undefined}>
            <DialogHeader onBack={step > 0 ? () => setStep(0) : undefined}>
              <DialogTitle>{step === 0 ? "Settings" : "Edit tag"}</DialogTitle>
            </DialogHeader>
            <DialogBody>
              {step === 0 && <Button onClick={() => setStep(1)}>Edit tag</Button>}
            </DialogBody>
          </DialogContent>
        </Dialog>
      );
    }

    const view = () => document.querySelector("[data-morph-panel] > [data-direction]");

    it("slides the deeper view in from the right and the previous one back in from the left", async () => {
      const user = userEvent.setup();
      render(<TwoStepDialog />);
      await user.click(screen.getByRole("button", { name: "Edit tag" }));
      expect(screen.getByRole("dialog", { name: "Edit tag" })).toBeInTheDocument();
      expect(view()).toHaveAttribute("data-direction", "forward");
      await user.click(screen.getByRole("button", { name: "Go back" }));
      expect(screen.getByRole("dialog", { name: "Settings" })).toBeInTheDocument();
      expect(view()).toHaveAttribute("data-direction", "back");
    });

    it("moves focus to the new view's title", async () => {
      const user = userEvent.setup();
      render(<TwoStepDialog />);
      await user.click(screen.getByRole("button", { name: "Edit tag" }));
      expect(screen.getByRole("heading", { name: "Edit tag" })).toHaveFocus();
      await user.click(screen.getByRole("button", { name: "Go back" }));
      expect(screen.getByRole("heading", { name: "Settings" })).toHaveFocus();
    });

    it("keeps a dialog without a step as it is", () => {
      renderDialog();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(document.querySelector("[data-morph-panel]")).toBeNull();
    });
  });

  describe("card chrome", () => {
    it.each(
      Object.entries(CHROME),
    )("spells the %s chrome the same at every breakpoint", (_accent, chrome) => {
      const tokens = chrome.all.split(" ");
      expect(chrome.sm).toBe(tokens.map((token) => `sm:${token}`).join(" "));
      expect(chrome.maxSm).toBe(tokens.map((token) => `max-sm:${token}`).join(" "));
    });
  });
});
