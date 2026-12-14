import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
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

    it("renders no expand button without onExpand", () => {
      renderGrid();
      expect(screen.queryByRole("button", { name: "Expand image" })).not.toBeInTheDocument();
    });

    it("calls onExpand without changing the selection", async () => {
      const onExpand = vi.fn();
      const onValueChange = vi.fn();
      render(
        <RadioGroup aria-label="Looks" onValueChange={onValueChange}>
          <ImageChoiceTile
            value="a"
            label="A"
            image={null}
            onExpand={onExpand}
            expandLabel="View A"
          />
        </RadioGroup>,
      );
      await userEvent.click(screen.getByRole("button", { name: "View A" }));
      expect(onExpand).toHaveBeenCalledTimes(1);
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("applies className to the wrapper and forwards the ref to the radio", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(
        <RadioGroup aria-label="Looks">
          <ImageChoiceTile ref={ref} value="a" label="A" image={null} className="custom" />
        </RadioGroup>,
      );
      expect(ref.current).toBe(screen.getByRole("radio", { name: "A" }));
      expect(ref.current?.parentElement).toHaveClass("custom");
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = renderGrid({ onExpand: () => {} });
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
