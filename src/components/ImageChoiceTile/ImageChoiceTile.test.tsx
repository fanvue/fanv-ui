import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { RepeatIcon } from "../Icons/RepeatIcon";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { ImageChoiceTile, type ImageChoiceTileProps } from "./ImageChoiceTile";

function renderGrid(tileProps: Partial<ImageChoiceTileProps> = {}, onValueChange = vi.fn()) {
  const { container } = render(
    <RadioGroup aria-label="Looks" defaultValue="look-1" onValueChange={onValueChange}>
      {[1, 2, 3].map((n) => (
        <ImageChoiceTile
          key={n}
          value={`look-${n}`}
          label={`Look ${n}`}
          image={<img src={`https://images.unsplash.com/photo-${n}?w=200`} alt="" />}
          {...tileProps}
        />
      ))}
    </RadioGroup>,
  );
  return { onValueChange, container };
}

describe("ImageChoiceTile", () => {
  describe("API", () => {
    it("names each tile by its label and marks the group value checked", () => {
      renderGrid();
      expect(screen.getByRole("radio", { name: "Look 1" })).toHaveAttribute("aria-checked", "true");
      expect(screen.getByRole("radio", { name: "Look 2" })).toHaveAttribute(
        "aria-checked",
        "false",
      );
    });

    it("selects a tile on click and reports its value", async () => {
      const { onValueChange } = renderGrid();
      await userEvent.click(screen.getByRole("radio", { name: "Look 3" }));
      expect(onValueChange).toHaveBeenCalledWith("look-3");
      expect(screen.getByRole("radio", { name: "Look 3" })).toHaveAttribute("aria-checked", "true");
    });

    it("moves focus between tiles with the arrow keys", async () => {
      renderGrid();
      await userEvent.tab();
      expect(screen.getByRole("radio", { name: "Look 1" })).toHaveFocus();
      await userEvent.keyboard("{ArrowDown}");
      expect(screen.getByRole("radio", { name: "Look 2" })).toHaveFocus();
    });

    it("applies className and forwards the ref to the radio", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(
        <RadioGroup aria-label="Looks">
          <ImageChoiceTile ref={ref} value="a" label="A" image={null} className="custom" />
        </RadioGroup>,
      );
      expect(ref.current).toBe(screen.getByRole("radio", { name: "A" }));
      expect(ref.current).toHaveClass("custom");
    });
  });

  describe("captioned shapes", () => {
    it.each([
      "swatch",
      "photo",
    ] as const)("shows the label once as the %s caption and name", (shape) => {
      render(
        <RadioGroup aria-label="Hair colour" defaultValue="brown">
          <ImageChoiceTile
            shape={shape}
            value="brown"
            label="Brown"
            image={<RepeatIcon data-testid="any-icon" />}
          />
        </RadioGroup>,
      );
      const radio = screen.getByRole("radio", { name: "Brown" });
      expect(radio).toHaveTextContent("Brown");
      expect(screen.getAllByText("Brown")).toHaveLength(1);
      const icons = radio.querySelectorAll("svg");
      expect(icons).toHaveLength(1);
      expect(icons[0]).toBe(screen.getByTestId("any-icon"));
      expect(screen.getByText("Brown")).toHaveAttribute("title", "Brown");
    });

    it.each([
      "swatch",
      "photo",
    ] as const)("applies className and forwards the ref to the %s radio", (shape) => {
      const ref = React.createRef<HTMLButtonElement>();
      render(
        <RadioGroup aria-label="Hair colour">
          <ImageChoiceTile
            ref={ref}
            shape={shape}
            value="brown"
            label="Brown"
            image={null}
            className="custom"
          />
        </RadioGroup>,
      );
      const radio = screen.getByRole("radio", { name: "Brown" });
      expect(ref.current).toBe(radio);
      expect(radio).toHaveClass("custom");
    });

    it("has no accessibility violations", async () => {
      const { container } = render(
        <RadioGroup aria-label="Hair colour" defaultValue="any">
          <ImageChoiceTile shape="swatch" value="any" label="Any" image={null} />
          <ImageChoiceTile
            shape="photo"
            value="brown"
            label="Brown"
            image={<img src="https://images.unsplash.com/photo-1?w=200" alt="" />}
          />
        </RadioGroup>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = renderGrid();
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
