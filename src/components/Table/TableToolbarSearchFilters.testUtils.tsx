import { type RenderResult, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { TableToolbarSearch, type TableToolbarSearchProps } from "./Table";
import type { TableToolbarSearchFilter } from "./TableToolbarSearchFilters";

export function makeFilters(): TableToolbarSearchFilter[] {
  return ["Platform", "Tag", "Date"].map((label) => ({
    id: label,
    name: `${label} is`,
    value: "Any",
    onRemove: vi.fn(),
    removeLabel: `Remove ${label} filter`,
  }));
}

export function renderSearch(props: Partial<TableToolbarSearchProps> = {}): RenderResult {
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

export const searchbox = () => screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });

export const formatHiddenFilters = (count: number) => `${count} more filters`;

export function mockLayout(availableWidth: number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    const ruler = this.closest("[inert]");
    if (!ruler) return new DOMRect();
    if (ruler === this) return new DOMRect(0, 0, availableWidth, 24);
    const index = Array.from(this.parentElement?.children ?? []).indexOf(this);
    return new DOMRect(index * 130, 0, 120, 24);
  });
}
