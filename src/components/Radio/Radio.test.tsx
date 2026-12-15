import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { Radio } from "./Radio";

describe("Radio", () => {
  describe("API", () => {
    it("applies custom className to container", () => {
      const { container } = render(
        <RadioGroup>
          <Radio className="custom-class" label="Test" value="test" />
        </RadioGroup>,
      );
      const wrapper = container.querySelector('[class*="custom-class"]') as HTMLElement;
      expect(wrapper).toHaveClass("custom-class");
    });

    it("forwards ref to radio button element", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(
        <RadioGroup>
          <Radio ref={ref} label="Test" value="test" />
        </RadioGroup>,
      );
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current).toHaveAttribute("role", "radio");
    });

    it("associates label with radio button using htmlFor", () => {
      render(
        <RadioGroup>
          <Radio id="test-radio" label="Test Label" value="test" />
        </RadioGroup>,
      );
      const label = screen.getByText("Test Label");
      const input = screen.getByRole("radio");
      expect(label).toHaveAttribute("for", "test-radio");
      expect(input).toHaveAttribute("id", "test-radio");
    });
  });

  describe("sizes", () => {
    it("applies default size by default", () => {
      render(
        <RadioGroup>
          <Radio label="Test" value="test" />
        </RadioGroup>,
      );
      const label = screen.getByText("Test");
      expect(label).toHaveClass("typography-body-default-16px-semibold");
    });

    it("applies small size when specified", () => {
      render(
        <RadioGroup>
          <Radio size="small" label="Test" value="test" />
        </RadioGroup>,
      );
      const label = screen.getByText("Test");
      expect(label).toHaveClass("typography-body-small-14px-semibold");
    });
  });

  describe("states", () => {
    it("supports checked state", () => {
      render(
        <RadioGroup defaultValue="test">
          <Radio label="Test" value="test" />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      expect(input).toHaveAttribute("data-state", "checked");
    });

    it("works uncontrolled with defaultValue", () => {
      render(
        <RadioGroup defaultValue="b">
          <Radio label="A" value="a" />
          <Radio label="B" value="b" />
        </RadioGroup>,
      );
      expect(screen.getByRole("radio", { name: "B" })).toHaveAttribute("data-state", "checked");
    });

    it("works controlled with value and onValueChange", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <RadioGroup value="a" onValueChange={onValueChange}>
          <Radio label="A" value="a" />
          <Radio label="B" value="b" />
        </RadioGroup>,
      );
      await user.click(screen.getByRole("radio", { name: "B" }));
      expect(onValueChange).toHaveBeenCalledWith("b");
    });

    it("supports disabled state", () => {
      render(
        <RadioGroup>
          <Radio label="Test" value="test" disabled />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      expect(input).toBeDisabled();
    });
  });

  describe("label and helper text", () => {
    it("renders without label", () => {
      render(
        <RadioGroup>
          <Radio value="test" />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      expect(input).toBeInTheDocument();
    });

    it("renders with helper text", () => {
      render(
        <RadioGroup>
          <Radio label="Test Label" helperText="Helper description" value="test" />
        </RadioGroup>,
      );
      expect(screen.getByText("Test Label")).toBeInTheDocument();
      expect(screen.getByText("Helper description")).toBeInTheDocument();
    });

    it("associates helper text with radio button using aria-describedby", () => {
      render(
        <RadioGroup>
          <Radio id="test-radio" label="Test" helperText="Helper description" value="test" />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      const helperText = screen.getByText("Helper description");

      expect(helperText).toHaveAttribute("id", "test-radio-helper");
      expect(input).toHaveAttribute("aria-describedby", "test-radio-helper");
    });

    it("does not set aria-describedby when helperText is not provided", () => {
      render(
        <RadioGroup>
          <Radio label="Test" value="test" />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      expect(input).not.toHaveAttribute("aria-describedby");
    });
  });

  describe("layout and avatar", () => {
    it("keeps the label associated with the radio in trailing layout", () => {
      render(
        <RadioGroup>
          <Radio id="trailing-radio" layout="trailing" label="Trailing" value="test" />
        </RadioGroup>,
      );
      const label = screen.getByText("Trailing");
      expect(label).toHaveAttribute("for", "trailing-radio");
      expect(screen.getByRole("radio")).toHaveAttribute("id", "trailing-radio");
    });

    it("renders the avatar slot content", () => {
      render(
        <RadioGroup>
          <Radio label="Jane Doe" value="jane" avatar={<span data-testid="avatar-slot" />} />
        </RadioGroup>,
      );
      expect(screen.getByTestId("avatar-slot")).toBeInTheDocument();
    });

    it("uses intrinsic width for leading and full width for trailing", () => {
      const { container } = render(
        <RadioGroup>
          <Radio className="leading-row" label="Lead" value="lead" />
          <Radio className="trailing-row" layout="trailing" label="Trail" value="trail" />
        </RadioGroup>,
      );
      const leading = container.querySelector(".leading-row");
      const trailing = container.querySelector(".trailing-row");
      expect(leading).toHaveClass("inline-flex");
      expect(leading).not.toHaveClass("w-full");
      expect(trailing).toHaveClass("w-full");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(
        <RadioGroup>
          <Radio label="Accessible Radio" value="test" />
        </RadioGroup>,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has no accessibility violations in trailing layout with an avatar", async () => {
      const { container } = render(
        <RadioGroup>
          <Radio
            layout="trailing"
            label="Jane Doe"
            helperText="@jane_doe"
            value="jane"
            avatar={<span aria-hidden="true" />}
          />
        </RadioGroup>,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it("has proper role", () => {
      render(
        <RadioGroup>
          <Radio label="Test" value="test" />
        </RadioGroup>,
      );
      const input = screen.getByRole("radio");
      expect(input).toBeInTheDocument();
    });
  });
  describe("card variant", () => {
    const renderCards = (props: Partial<React.ComponentProps<typeof RadioGroup>> = {}) =>
      render(
        <RadioGroup aria-label="Creator type" {...props}>
          <Radio
            variant="card"
            value="person"
            label="I'm a real person"
            helperText="Your content is not made using AI."
            icon={<svg data-testid="person-icon" />}
          />
          <Radio
            variant="card"
            value="ai"
            label="I'm an AI creator"
            helperText="Your content is made using AI."
            icon={<svg data-testid="ai-icon" />}
          />
        </RadioGroup>,
      );

    it("names each card by its title and describes it by its description", () => {
      renderCards();
      const ai = screen.getByRole("radio", { name: "I'm an AI creator" });
      expect(ai).toHaveAccessibleDescription("Your content is made using AI.");
    });

    it("hides the trailing icon from assistive technology", () => {
      renderCards();
      expect(screen.getByTestId("ai-icon").closest("[aria-hidden='true']")).not.toBeNull();
    });

    it("selects a card when its description is clicked", async () => {
      const onValueChange = vi.fn();
      renderCards({ defaultValue: "person", onValueChange });
      await userEvent.click(screen.getByText("Your content is made using AI."));
      expect(screen.getByRole("radio", { name: "I'm an AI creator" })).toBeChecked();
      expect(screen.getByRole("radio", { name: "I'm a real person" })).not.toBeChecked();
      expect(onValueChange).toHaveBeenCalledWith("ai");
    });

    it("does not select a disabled card", async () => {
      renderCards({ defaultValue: "person", disabled: true });
      await userEvent.click(screen.getByText("I'm an AI creator"));
      expect(screen.getByRole("radio", { name: "I'm an AI creator" })).not.toBeChecked();
    });

    it("forwards ref and className to the card", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(
        <RadioGroup>
          <Radio ref={ref} variant="card" label="Card" value="card" className="custom-card" />
        </RadioGroup>,
      );
      expect(ref.current).toBe(screen.getByRole("radio", { name: "Card" }));
      expect(ref.current).toHaveClass("custom-card");
    });

    it("has no accessibility violations", async () => {
      const { container } = renderCards({ defaultValue: "ai" });
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
