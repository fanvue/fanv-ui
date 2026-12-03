import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Select, SelectContent, SelectItem } from "./Select";

describe("Select surface", () => {
  it("uses the elevated input surface with no resting border", () => {
    render(
      <Select aria-label="Audience" surface="elevated">
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveClass("bg-inputs-inputs-elevated", "border-0");
    expect(trigger).not.toHaveClass("border-border-input");
    expect(trigger).not.toHaveClass("bg-inputs-inputs-primary");
  });

  it("uses the primary input surface by default", () => {
    render(
      <Select aria-label="Audience">
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveClass("bg-inputs-inputs-primary", "border-border-input");
    expect(trigger).not.toHaveClass("bg-inputs-inputs-elevated");
  });

  it("keeps the elevated error ring outside the focus ring and drops the hover ring", () => {
    render(
      <Select aria-label="Audience" surface="elevated" error>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveClass(
      "shadow-[inset_0_0_0_1px_var(--color-error-content)]",
      "focus-visible:shadow-[inset_0_0_0_1px_var(--color-error-content),inset_0_0_0_3px_var(--fv-focus-ring-color)]",
    );
    expect(trigger).not.toHaveClass("focus-visible:shadow-focus-ring");
    expect(trigger).not.toHaveClass(
      "hover:not-focus-visible:not-data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
    );
    expect(trigger).not.toHaveClass("theme-v2:shadow-none");
  });

  it("drops the elevated error ring when disabled under theme-v2, as the primary border does", () => {
    render(
      <Select aria-label="Audience" surface="elevated" error disabled>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByRole("combobox")).toHaveClass(
      "shadow-[inset_0_0_0_1px_var(--color-error-content)]",
      "theme-v2:shadow-none",
    );
  });

  it("rings an elevated select on focus, when open and on hover otherwise, and not when disabled", () => {
    const { unmount } = render(
      <Select aria-label="Audience" surface="elevated">
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(screen.getByRole("combobox")).toHaveClass(
      "focus-visible:shadow-focus-ring",
      "hover:not-focus-visible:not-data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
      "data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
      "theme-v2:focus-visible:shadow-[inset_0_0_0_1px_var(--color-border-selected)]",
      "theme-v2:data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-selected)]",
    );
    unmount();
    render(
      <Select aria-label="Audience" surface="elevated" disabled>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    const disabledTrigger = screen.getByRole("combobox");
    expect(disabledTrigger).toHaveClass("bg-inputs-inputs-elevated");
    expect(disabledTrigger).not.toHaveClass(
      "hover:not-focus-visible:not-data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
    );
    expect(disabledTrigger).not.toHaveClass(
      "data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-input-hover)]",
    );
    expect(disabledTrigger).not.toHaveClass(
      "theme-v2:data-[state=open]:shadow-[inset_0_0_0_1px_var(--color-border-selected)]",
    );
  });

  it("leaves the filled variant as it is", () => {
    render(
      <Select aria-label="Audience" variant="filled" surface="elevated">
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveClass("bg-background-secondary", "border-transparent");
    expect(trigger).not.toHaveClass("bg-inputs-inputs-elevated");
    expect(trigger).not.toHaveClass("border-0");
  });

  it("has no accessibility violations on the elevated surface", async () => {
    const { container } = render(
      <Select label="Audience" surface="elevated">
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
