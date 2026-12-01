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

function renderSearch(props: Partial<TableToolbarSearchProps> = {}) {
  return render(
    <TableToolbarSearch
      value=""
      onValueChange={() => {}}
      placeholder="Search"
      clearLabel="Clear search"
      {...props}
    />,
  );
}

const searchbox = () => screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });

describe("TableToolbarSearch filters", () => {
  it("gives each filter a remove button that calls its own onRemove", async () => {
    const user = userEvent.setup();
    const filters = makeFilters();
    renderSearch({ filters });
    expect(screen.getAllByTestId("tag")).toHaveLength(3);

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
    const clearAll = { clearFiltersLabel: "Clear all", onClearFilters };
    const { unmount } = renderSearch({ filters: makeFilters(), ...clearAll });

    await user.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onClearFilters).toHaveBeenCalledOnce();

    unmount();
    renderSearch({ filters: [], ...clearAll });
    expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument();
  });

  it("renders no Clear all unless both its label and its handler are given", () => {
    const { unmount } = renderSearch({ filters: makeFilters(), onClearFilters: () => {} });
    expect(screen.getAllByRole("button")).toHaveLength(3);

    unmount();
    renderSearch({ filters: makeFilters(), clearFiltersLabel: "Clear all" });
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.queryByRole("button", { name: "Clear all" })).not.toBeInTheDocument();
  });

  it("keeps TableToolbarSearchProps an interface that consumers can extend", () => {
    const extended: TableToolbarSearchPropsCanBeExtended = {
      value: "",
      onValueChange: () => {},
      clearLabel: "Clear search",
    };

    render(<TableToolbarSearch {...extended} placeholder="Search" />);

    expect(searchbox()).toBeInTheDocument();
  });

  it("renders the bare field when no filters are passed", () => {
    renderSearch();

    const label = searchbox().labels?.[0];
    expect(label?.children).toHaveLength(2);
    expect(searchbox().parentElement).toBe(label);
    expect(label).not.toHaveAttribute("for");
    expect(searchbox()).not.toHaveAttribute("id");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("points its label at the input, so the first remove button cannot become the label's control", () => {
    renderSearch({ filters: makeFilters() });

    expect(searchbox().id).not.toBe("");
    expect(searchbox().labels).toHaveLength(1);
    expect(searchbox().labels?.[0]?.htmlFor).toBe(searchbox().id);
  });

  it("keeps an id passed by the caller on the input and in the label", () => {
    renderSearch({ id: "links-search", filters: makeFilters() });

    expect(searchbox()).toHaveAttribute("id", "links-search");
    expect(searchbox().labels?.[0]).toHaveAttribute("for", "links-search");
  });

  it("has no accessibility violations with filters applied", async () => {
    const { container } = renderSearch({ filters: makeFilters() });

    expect(await axe(container)).toHaveNoViolations();
  });
});
