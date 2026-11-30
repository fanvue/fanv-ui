import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { TableToolbarSearch, type TableToolbarSearchProps } from "./Table";
import type { TableToolbarSearchFilter } from "./TableToolbarSearchFilters";

interface TableToolbarSearchPropsCanBeExtended extends TableToolbarSearchProps {
  extra?: string;
}

function makeFilters(): TableToolbarSearchFilter[] {
  return ["Platform", "Tag", "Date"].map((label) => ({
    id: label,
    name: `${label} is`,
    value: "Any",
    onRemove: vi.fn(),
    removeLabel: `Remove ${label} filter`,
  }));
}

function renderSearch(filters: TableToolbarSearchFilter[], onClearFilters = vi.fn()) {
  return render(
    <TableToolbarSearch
      value=""
      onValueChange={() => {}}
      placeholder="Search"
      clearLabel="Clear search"
      filters={filters}
      clearFiltersLabel="Clear all"
      onClearFilters={onClearFilters}
    />,
  );
}

describe("TableToolbarSearch filters", () => {
  it("gives each filter a remove button that calls its own onRemove", async () => {
    const user = userEvent.setup();
    const filters = makeFilters();
    renderSearch(filters);

    await user.click(screen.getByRole("button", { name: "Remove Tag filter" }));

    expect(filters[1]?.onRemove).toHaveBeenCalledOnce();
    expect(filters[0]?.onRemove).toHaveBeenCalledTimes(0);
    expect(filters[2]?.onRemove).toHaveBeenCalledTimes(0);
    expect(screen.getByRole("button", { name: "Remove Platform filter" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove Date filter" })).toBeInTheDocument();
  });

  it("calls onClearFilters from Clear all, and hides Clear all when no filter is applied", async () => {
    const user = userEvent.setup();
    const onClearFilters = vi.fn();
    const { unmount } = renderSearch(makeFilters(), onClearFilters);

    await user.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onClearFilters).toHaveBeenCalledOnce();

    unmount();
    renderSearch([], onClearFilters);
    expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument();
  });

  it("keeps TableToolbarSearchProps an interface that consumers can extend", () => {
    const extended: TableToolbarSearchPropsCanBeExtended = {
      value: "",
      onValueChange: () => {},
      clearLabel: "Clear search",
    };

    render(<TableToolbarSearch {...extended} placeholder="Search" />);

    expect(screen.getByRole("searchbox", { name: "Search" })).toBeInTheDocument();
  });

  it("renders no Clear all unless both its label and its handler are given", () => {
    const { rerender } = render(
      <TableToolbarSearch
        value=""
        onValueChange={() => {}}
        placeholder="Search"
        clearLabel="Clear search"
        filters={makeFilters()}
        onClearFilters={() => {}}
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(3);

    rerender(
      <TableToolbarSearch
        value=""
        onValueChange={() => {}}
        placeholder="Search"
        clearLabel="Clear search"
        filters={makeFilters()}
        clearFiltersLabel="Clear all"
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument();
  });

  it("renders the bare field when no filters are passed", () => {
    render(
      <TableToolbarSearch
        value=""
        onValueChange={() => {}}
        placeholder="Search"
        clearLabel="Clear search"
      />,
    );

    const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });
    const label = input.labels?.[0];
    expect(label?.children).toHaveLength(2);
    expect(input.parentElement).toBe(label);
    expect(label).not.toHaveAttribute("for");
    expect(input).not.toHaveAttribute("id");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("points its label at the input, so the first remove button cannot become the label's control", () => {
    renderSearch(makeFilters());

    const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });
    expect(input.id).not.toBe("");
    expect(input.labels).toHaveLength(1);
    expect(input.labels?.[0]?.htmlFor).toBe(input.id);
  });

  it("keeps an id passed by the caller on the input and in the label", () => {
    render(
      <TableToolbarSearch
        id="links-search"
        value=""
        onValueChange={() => {}}
        placeholder="Search"
        clearLabel="Clear search"
        filters={makeFilters()}
      />,
    );

    const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });
    expect(input).toHaveAttribute("id", "links-search");
    expect(input.labels?.[0]).toHaveAttribute("for", "links-search");
  });

  it("has no accessibility violations with filters applied", async () => {
    const { container } = renderSearch(makeFilters());

    expect(await axe(container)).toHaveNoViolations();
  });
});
