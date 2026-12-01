import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as React from "react";
import { describe, expect, it, vi } from "vitest";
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
    expect(aside).toHaveClass("absolute", "top-0", "left-[calc(100%+2.5rem)]", "w-[370px]");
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

  it("ignores the aside when the size is full", () => {
    renderDialog({ aside: <p>Step list</p>, size: "full" });

    expect(screen.getByText("Test Dialog")).toBeInTheDocument();
    expect(screen.queryByText("Step list")).not.toBeInTheDocument();
  });
});

describe("DialogContent accent", () => {
  it("draws the v2 Create Post card: Surface Primary with the AI modal stroke", () => {
    renderDialog({ accent: "ai" });

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveClass("fv-ai-modal-stroke", "bg-surface-primary");
    expect(dialog).not.toHaveClass("border-modal-stroke");
    expect(dialog).not.toHaveClass("shadow-blur-menu");
  });

  it("uses the modal border by default", () => {
    renderDialog();

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveClass("border-modal-stroke");
    expect(dialog).not.toHaveClass("fv-ai-modal-stroke");
  });
});

describe("DialogOverlay variant", () => {
  it("dims and blurs the page when heavy", () => {
    renderDialog({ overlayProps: { variant: "heavy" } });

    const overlay = document.querySelector('[data-variant="heavy"]');
    expect(overlay).toHaveClass("bg-background-overlay-heavy", "backdrop-blur-[20px]");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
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
    expect(close.compareDocumentPosition(graphic) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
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

  it("renders nothing for a falsy actions value, not a stray 0", () => {
    renderDialog(undefined, { actions: 0 });

    const close = screen.getByRole("button", { name: "Close" });
    expect(close.parentElement).not.toHaveTextContent("0");
    expect(screen.getByText("Test Dialog")).toBeInTheDocument();
  });
});
