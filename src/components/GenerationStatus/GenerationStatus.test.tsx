import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { GenerationStatus } from "./GenerationStatus";

const FAILED = {
  state: "failed",
  title: "Couldn't create her looks",
  description: "Something went wrong on our side. Your answers are saved.",
} as const;

describe("GenerationStatus", () => {
  it("announces a state change in the same status region, without moving focus", () => {
    const { rerender } = render(
      <GenerationStatus
        state="slow"
        title="Still creating her looks"
        description="Taking longer than usual."
        action={{ label: "Notify me" }}
      />,
    );
    const region = screen.getByRole("status");
    const button = screen.getByRole("button", { name: "Notify me" });
    button.focus();
    expect(region).toHaveTextContent("Still creating her looksTaking longer than usual.");

    rerender(<GenerationStatus {...FAILED} action={{ label: "Try again" }} />);
    expect(screen.getByRole("status")).toBe(region);
    expect(region).toHaveTextContent(`${FAILED.title}${FAILED.description}`);
    expect(button).toHaveFocus();
    expect(button).toHaveAccessibleName("Try again");
  });

  it("keeps focus in the row when the pressed action goes away", async () => {
    const { rerender } = render(<GenerationStatus {...FAILED} action={{ label: "Try again" }} />);
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Try again" })).toHaveFocus();
    rerender(<GenerationStatus state="working" title="Creating her looks" />);
    expect(screen.getByRole("status")).toHaveFocus();
  });

  it("calls the action from a button outside the status region", async () => {
    const onClick = vi.fn();
    render(<GenerationStatus {...FAILED} action={{ label: "Try again", onClick }} />);
    const button = screen.getByRole("button", { name: "Try again" });
    expect(screen.getByRole("status")).not.toContainElement(button);
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it.each([
    ["working", 25],
    ["slow", 25],
    ["failed", 0],
    ["rejected", 0],
  ] as const)("shows one icon and no button when %s without an action", async (state, dots) => {
    const { container } = render(<GenerationStatus state={state} title="Her looks" />);
    expect(container.querySelectorAll("svg")).toHaveLength(1);
    expect(container.querySelectorAll("circle")).toHaveLength(dots);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("forwards ref, className and HTML attributes to the row", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<GenerationStatus {...FAILED} ref={ref} className="custom" data-testid="row" />);
    expect(ref.current).toBe(screen.getByTestId("row"));
    expect(ref.current).toHaveClass("custom");
  });

  it("has no accessibility violations with an action", async () => {
    const { container } = render(<GenerationStatus {...FAILED} action={{ label: "Try again" }} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
