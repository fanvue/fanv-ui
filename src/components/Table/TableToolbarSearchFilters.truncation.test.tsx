import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  formatHiddenFilters,
  makeFilters,
  mockLayout,
  renderSearch,
} from "./TableToolbarSearchFilters.testUtils";

describe("TableToolbarSearch filters truncation", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("cuts the first filter to the room left when it does not fit whole", () => {
    mockLayout(240);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    const remove = screen.getByRole("button", { name: "Remove Platform filter" });
    const tag = remove.closest<HTMLElement>("[data-testid='tag']");
    expect(tag).toHaveStyle({ maxWidth: "110px" });
    expect(tag).toHaveTextContent("Platform is Any");
    expect(screen.queryByRole("button", { name: "Remove Tag filter" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2 more filters" })).toBeInTheDocument();
  });

  it("shows the filters that fit whole, then cuts the next one and counts the rest in +N", () => {
    mockLayout(370);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    const whole = screen.getByRole("button", { name: "Remove Platform filter" });
    const cut = screen.getByRole("button", { name: "Remove Tag filter" });
    expect(whole.closest("[data-testid='tag']")).not.toHaveAttribute("style");
    expect(cut.closest("[data-testid='tag']")).toHaveStyle({ maxWidth: "110px" });
    expect(screen.queryByRole("button", { name: "Remove Date filter" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "1 more filters" })).toBeInTheDocument();
  });

  it("folds the filter into +N when the room left is under the floor for a cut filter", () => {
    mockLayout(230);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(screen.queryAllByRole("button", { name: /^Remove .+ filter$/ })).toHaveLength(0);
    expect(screen.getByRole("button", { name: "3 more filters" })).toBeInTheDocument();
  });

  it("sets the full text as the title of the cut filter only", () => {
    mockLayout(370);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    const whole = screen.getByRole("button", { name: "Remove Platform filter" });
    const cut = screen.getByRole("button", { name: "Remove Tag filter" });
    expect(whole.closest("[data-testid='tag']")).not.toHaveAttribute("title");
    expect(cut.closest("[data-testid='tag']")).toHaveAttribute("title", "Tag is Any");
    expect(cut.closest("[data-testid='tag']")).not.toHaveClass("shrink-0");
    expect(whole.closest("[data-testid='tag']")).toHaveClass("shrink-0");
  });
});
