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

  it("calls the action from a button outside the status region", async () => {
    const onClick = vi.fn();
    render(<GenerationStatus {...FAILED} action={{ label: "Try again", onClick }} />);
    const button = screen.getByRole("button", { name: "Try again" });
    expect(screen.getByRole("status")).not.toContainElement(button);
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders no button without an action", () => {
    render(<GenerationStatus state="working" title="Creating her looks" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it.each([
    ["working", 25],
    ["slow", 25],
    ["failed", 0],
    ["rejected", 0],
  ] as const)("shows one icon when %s, with %i loader dots", (state, dots) => {
    const { container } = render(<GenerationStatus state={state} title="Her looks" />);
    expect(container.querySelectorAll("svg")).toHaveLength(1);
    expect(container.querySelectorAll("circle")).toHaveLength(dots);
  });

  it("forwards ref, className and HTML attributes to the row", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<GenerationStatus {...FAILED} ref={ref} className="custom" data-testid="row" />);
    expect(ref.current).toBe(screen.getByTestId("row"));
    expect(ref.current).toHaveClass("custom");
  });

  it.each([
    "working",
    "slow",
    "failed",
    "rejected",
  ] as const)("has no accessibility violations when %s", async (state) => {
    const { container } = render(
      <GenerationStatus {...FAILED} state={state} action={{ label: "Try again" }} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
