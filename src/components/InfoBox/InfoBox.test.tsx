import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { InfoBox, InfoBoxContent, InfoBoxTrigger } from "./InfoBox";

function renderInfoBox(contentProps?: React.ComponentPropsWithoutRef<typeof InfoBoxContent>) {
  return render(
    <InfoBox>
      <InfoBoxTrigger>Open</InfoBoxTrigger>
      <InfoBoxContent heading="Title" {...contentProps}>
        Info text
      </InfoBoxContent>
    </InfoBox>,
  );
}

async function openInfoBox(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "Open" }));
  return screen.findByRole("dialog");
}

describe("InfoBox", () => {
  describe("API", () => {
    it("renders content on click", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByText("Info text")).toBeInTheDocument();
    });

    it("hides content when not clicked", () => {
      renderInfoBox();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("renders heading", async () => {
      const user = userEvent.setup();
      renderInfoBox({ heading: "My Heading" });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByText("My Heading")).toBeInTheDocument();
    });

    it("renders icon", async () => {
      const user = userEvent.setup();
      renderInfoBox({ icon: <span data-testid="icon">i</span> });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByTestId("icon")).toBeInTheDocument();
    });

    it("renders pill", async () => {
      const user = userEvent.setup();
      renderInfoBox({ pill: <span data-testid="pill">New</span> });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByTestId("pill")).toBeInTheDocument();
    });

    it("renders action buttons", async () => {
      const user = userEvent.setup();
      renderInfoBox({
        primaryAction: { label: "OK" },
        secondaryAction: { label: "Dismiss" },
      });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByRole("button", { name: "OK" })).toBeInTheDocument();
      expect(within(dialog).getByRole("button", { name: "Dismiss" })).toBeInTheDocument();
    });

    it("calls onClick when action button is clicked", async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      renderInfoBox({ primaryAction: { label: "OK", onClick: handleClick } });
      const dialog = await openInfoBox(user);
      await user.click(within(dialog).getByRole("button", { name: "OK" }));
      expect(handleClick).toHaveBeenCalledOnce();
    });

    it("renders custom element action", async () => {
      const user = userEvent.setup();
      renderInfoBox({
        primaryAction: { element: <a href="/link">Custom</a> },
      });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByRole("link", { name: "Custom" })).toBeInTheDocument();
    });

    it("calls onClose when the close button is clicked", async () => {
      const handleClose = vi.fn();
      const user = userEvent.setup();
      renderInfoBox({ onClose: handleClose, closeLabel: "Dismiss tip" });
      const dialog = await openInfoBox(user);
      await user.click(within(dialog).getByRole("button", { name: "Dismiss tip" }));
      expect(handleClose).toHaveBeenCalledOnce();
    });

    it("closes an uncontrolled info box when the close button is clicked", async () => {
      const user = userEvent.setup();
      renderInfoBox({ onClose: () => {}, closeLabel: "Dismiss tip" });
      const dialog = await openInfoBox(user);
      expect(dialog).toHaveTextContent("Info text");
      await user.click(within(dialog).getByRole("button", { name: "Dismiss tip" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();
    });

    it("calls onClose when Escape is pressed", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      renderInfoBox({ onClose });
      await openInfoBox(user);
      await user.keyboard("{Escape}");
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("calls onClose when clicking outside", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      renderInfoBox({ onClose });
      await openInfoBox(user);
      fireEvent.pointerDown(document.body);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does not call onClose when the caller prevents an Escape close", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      renderInfoBox({ onClose, onEscapeKeyDown: (e) => e.preventDefault() });
      const dialog = await openInfoBox(user);
      await user.keyboard("{Escape}");
      expect(dialog).toBeInTheDocument();
      expect(onClose).not.toHaveBeenCalled();
    });

    it("renders no close button without onClose", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByText("Title")).toBeInTheDocument();
      expect(within(dialog).queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    });

    it("renders status in the actions row", async () => {
      const user = userEvent.setup();
      renderInfoBox({ status: "1 of 3", primaryAction: { label: "Next" } });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByText("1 of 3")).toBeInTheDocument();
      expect(within(dialog).getByRole("button", { name: "Next" })).toBeInTheDocument();
    });

    it("compact size shows the label and close only", async () => {
      const user = userEvent.setup();
      renderInfoBox({ size: "compact", onClose: () => {}, primaryAction: { label: "OK" } });
      const dialog = await openInfoBox(user);
      expect(within(dialog).getByText("Info text")).toBeInTheDocument();
      expect(within(dialog).getByRole("button", { name: "Close" })).toBeInTheDocument();
      expect(within(dialog).queryByText("Title")).not.toBeInTheDocument();
      expect(within(dialog).queryByRole("button", { name: "OK" })).not.toBeInTheDocument();
    });

    it("applies custom className to content", async () => {
      const user = userEvent.setup();
      renderInfoBox({ className: "custom-class" });
      await openInfoBox(user);
      expect(document.querySelector(".custom-class")).toBeInTheDocument();
    });

    it("sets a focus ring colour that contrasts with the inverted surface", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      const dialog = await openInfoBox(user);
      expect(dialog).toHaveClass(
        "bg-surface-primary-inverted",
        "[--fv-focus-ring-color:var(--color-content-primary-inverted)]",
      );
    });

    it("forwards ref to content", async () => {
      const ref = React.createRef<HTMLDivElement>();
      const user = userEvent.setup();
      render(
        <InfoBox>
          <InfoBoxTrigger>Open</InfoBoxTrigger>
          <InfoBoxContent ref={ref} heading="Title">
            Info text
          </InfoBoxContent>
        </InfoBox>,
      );
      await openInfoBox(user);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe("keyboard", () => {
    it("closes on Escape", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      await openInfoBox(user);
      await user.keyboard("{Escape}");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("action buttons are keyboard-reachable", async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      renderInfoBox({ primaryAction: { label: "OK", onClick: handleClick } });
      await openInfoBox(user);
      const dialog = await screen.findByRole("dialog");
      const okButton = within(dialog).getByRole("button", { name: "OK" });
      okButton.focus();
      await user.keyboard("{Enter}");
      expect(handleClick).toHaveBeenCalledOnce();
    });
  });

  // Defends against the Android Chrome synthetic-click that can land on a
  // click-based Radix trigger at the end of a scroll-drag.
  describe("touch tap gate", () => {
    it("does not open on a drag-end synthetic click", () => {
      renderInfoBox();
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

    it("opens on a stationary touch tap", async () => {
      renderInfoBox();
      const trigger = screen.getByRole("button", { name: "Open" });
      fireEvent.pointerDown(trigger, {
        pointerType: "touch",
        pointerId: 1,
        clientX: 5,
        clientY: 5,
      });
      fireEvent.pointerUp(trigger, {
        pointerType: "touch",
        pointerId: 1,
        clientX: 6,
        clientY: 6,
      });
      fireEvent.click(trigger);
      expect(await screen.findByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      await openInfoBox(user);
      const results = await axe(document.body);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations with close, status and actions", async () => {
      const user = userEvent.setup();
      renderInfoBox({ onClose: () => {}, status: "1 of 3", primaryAction: { label: "Next" } });
      await openInfoBox(user);
      const results = await axe(document.body);
      expect(results).toHaveNoViolations();
    });

    it("names a compact info box after its text", async () => {
      const user = userEvent.setup();
      renderInfoBox({ size: "compact", onClose: () => {} });
      const dialog = await openInfoBox(user);
      expect(dialog).toHaveAccessibleName("Info text");
      const results = await axe(document.body);
      expect(results).toHaveNoViolations();
    });

    it("names an info box without a heading after its text", async () => {
      const user = userEvent.setup();
      renderInfoBox({ heading: undefined });
      const dialog = await openInfoBox(user);
      expect(dialog).toHaveAccessibleName("Info text");
      const results = await axe(document.body);
      expect(results).toHaveNoViolations();
    });

    it("names an info box with a heading after the heading", async () => {
      const user = userEvent.setup();
      renderInfoBox();
      const dialog = await openInfoBox(user);
      expect(dialog).toHaveAccessibleName("Title");
    });
  });
});
