import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { TableToolbarSearch, type TableToolbarSearchProps } from "./Table";
import type {
  TableToolbarSearchFilter,
  TableToolbarSearchFilterOption,
} from "./TableToolbarSearchFilters";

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

const formatHiddenFilters = (count: number) => `${count} more filters`;

function mockLayout(availableWidth: number) {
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

describe("TableToolbarSearch filters", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("gives each filter a remove button that calls its own onRemove", async () => {
    const user = userEvent.setup();
    const filters = makeFilters();
    renderSearch({ filters });
    const shownTags = screen.getAllByTestId("tag").filter((tag) => !tag.closest("[inert]"));
    expect(shownTags).toHaveLength(3);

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

  it("collapses the filters that do not fit into a +N tag named by formatHiddenFilters", () => {
    mockLayout(300);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(screen.getByRole("button", { name: "Remove Platform filter" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove Tag filter" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove Date filter" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "2 more filters" })).toBeInTheDocument();
  });

  it("counts every filter in +N, cutting none, when not even the first fits", () => {
    mockLayout(150);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(screen.queryAllByRole("button", { name: /^Remove .+ filter$/ })).toHaveLength(0);
    expect(screen.getByRole("button", { name: "3 more filters" })).toBeInTheDocument();
  });

  it("cuts the first filter to the room left, keeping its full name, when it does not fit whole", () => {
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

  it("shows no filter and no +N tag when not even +N fits beside the input", () => {
    mockLayout(100);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(screen.queryAllByRole("button", { name: /^Remove .+ filter$/ })).toHaveLength(0);
    expect(screen.queryByRole("button", { name: /more filters/ })).not.toBeInTheDocument();
    expect(searchbox()).toBeInTheDocument();
  });

  it("hides the filters below md until the row is measured, mobile-first", () => {
    renderSearch({ filters: makeFilters() });

    const shownTag = screen.getAllByTestId("tag").find((tag) => !tag.closest("[inert]"));
    const row = shownTag?.parentElement;
    expect(row).toHaveClass("hidden", "md:flex");
    expect(row).not.toHaveClass("flex");
  });

  it("reads the +N tag as its visible text when formatHiddenFilters is not passed", () => {
    mockLayout(300);
    renderSearch({ filters: makeFilters() });

    const shownTag = screen.getAllByText("+2").find((tag) => !tag.closest("[inert]"));
    expect(shownTag).toBeDefined();
    expect(shownTag?.closest("[aria-hidden]")).toBeNull();
    expect(screen.getByRole("button", { name: "+2" })).toBeInTheDocument();
  });

  it("shows every filter and no +N tag when they all fit", () => {
    mockLayout(1000);
    renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(screen.getAllByRole("button", { name: /^Remove .+ filter$/ })).toHaveLength(3);
    expect(screen.queryByRole("button", { name: /more filters/ })).not.toBeInTheDocument();
  });

  it("opens the hidden filters from +N, each with its own remove button", async () => {
    mockLayout(300);
    const user = userEvent.setup();
    const filters = makeFilters();
    renderSearch({ filters, formatHiddenFilters });

    await user.click(screen.getByRole("button", { name: "2 more filters" }));
    const popover = screen.getByRole("dialog", { name: "2 more filters" });
    await user.click(within(popover).getByRole("button", { name: "Remove Date filter" }));

    expect(within(popover).getByRole("button", { name: "Remove Tag filter" })).toBeInTheDocument();
    expect(filters[2]?.onRemove).toHaveBeenCalledOnce();
    expect(filters[1]?.onRemove).toHaveBeenCalledTimes(0);
    expect(filters[0]?.onRemove).toHaveBeenCalledTimes(0);
  });

  it("closes the popover and focuses the input when the last hidden filter is removed", async () => {
    mockLayout(300);
    const user = userEvent.setup();
    function Harness() {
      const [applied, setApplied] = React.useState(makeFilters());
      return (
        <TableToolbarSearch
          value=""
          onValueChange={() => {}}
          placeholder="Search"
          clearLabel="Clear search"
          formatHiddenFilters={formatHiddenFilters}
          filters={applied.map((filter) => ({
            ...filter,
            onRemove: () =>
              setApplied((current) => current.filter((item) => item.id !== filter.id)),
          }))}
        />
      );
    }
    render(<Harness />);

    await user.click(screen.getByRole("button", { name: "2 more filters" }));
    await user.click(screen.getByRole("button", { name: "Remove Tag filter" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(searchbox()).toHaveFocus();
  });

  it("returns focus to +N and closes the popover on Escape", async () => {
    mockLayout(300);
    const user = userEvent.setup();
    renderSearch({ filters: makeFilters(), formatHiddenFilters });
    const more = screen.getByRole("button", { name: "2 more filters" });

    await user.click(more);
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(more).toHaveFocus();
  });

  it("has no accessibility violations with filters applied", async () => {
    const { container } = renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(await axe(container)).toHaveNoViolations();
  });

  it("has no accessibility violations with a collapsed tail", async () => {
    mockLayout(300);
    const { container } = renderSearch({ filters: makeFilters(), formatHiddenFilters });

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("TableToolbarSearch filter options", () => {
  const combobox = () => screen.getByRole<HTMLInputElement>("combobox", { name: "Search" });

  function makeOptions(): [TableToolbarSearchFilterOption, TableToolbarSearchFilterOption] {
    return [
      { id: "date", label: "Date", value: "Last 7 days", onSelect: vi.fn() },
      { id: "platform", label: "Platform", onSelect: vi.fn() },
    ];
  }

  function Controlled(props: Partial<TableToolbarSearchProps>) {
    const [query, setQuery] = React.useState("");
    return (
      <TableToolbarSearch
        value={query}
        onValueChange={setQuery}
        placeholder="Search"
        clearLabel="Clear search"
        filterOptionsLabel="Add a filter"
        {...props}
      />
    );
  }

  it("opens the list on click, with each option's current value", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    const list = await screen.findByRole("dialog", { name: "Add a filter" });
    const dateRow = within(list).getByRole("button", { name: "Date Last 7 days" });
    expect(within(dateRow).getByText("Last 7 days")).toBeInTheDocument();
    expect(combobox()).toHaveAttribute("aria-controls", list.id);

    expect(within(list).getByRole("button", { name: "Date Last 7 days" })).toBeInTheDocument();
    expect(within(list).getByRole("button", { name: "Platform" })).toBeInTheDocument();
    expect(combobox()).toHaveFocus();
    expect(combobox()).toHaveAttribute("aria-expanded", "true");
  });

  it("does not open the list when the input only gets focus", async () => {
    render(<Controlled filterOptions={makeOptions()} />);

    act(() => combobox().focus());

    expect(combobox()).toHaveFocus();
    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
    expect(combobox()).toHaveAttribute("aria-expanded", "false");
    expect(combobox()).toHaveAttribute("aria-haspopup", "dialog");
    expect(combobox()).not.toHaveAttribute("aria-controls");
  });

  it("does not reopen the list when focus comes back to the input after a pick", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    await user.click(await screen.findByRole("button", { name: "Platform" }));
    act(() => combobox().blur());
    act(() => combobox().focus());

    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
  });

  it("calls the caller's onFocus, onClick and onKeyDown once each", async () => {
    const user = userEvent.setup();
    const onFocus = vi.fn();
    const onClick = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <Controlled
        filterOptions={makeOptions()}
        onFocus={onFocus}
        onClick={onClick}
        onKeyDown={onKeyDown}
      />,
    );

    await user.click(combobox());
    await user.keyboard("{ArrowDown}");

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Date Last 7 days" })).toHaveFocus();
  });

  it("closes the list from Clear search, and keeps it open when the input is clicked again", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.type(combobox(), "a");
    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.click(combobox());
    expect(screen.getByRole("dialog", { name: "Add a filter" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear search" }));

    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
    expect(combobox()).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the list open when the field around the input is clicked", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    const list = await screen.findByRole("dialog", { name: "Add a filter" });
    const field = combobox().closest("label");
    if (!field) throw new Error("no field");
    const icon = field.querySelector("svg");
    if (!icon) throw new Error("no icon");
    await user.click(icon);

    expect(screen.getByRole("dialog", { name: "Add a filter" })).toBe(list);
  });

  it("opens the list and moves focus to the first row on Arrow Down from the input", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    act(() => combobox().focus());
    await user.keyboard("{ArrowDown}");

    await screen.findByRole("dialog", { name: "Add a filter" });
    expect(screen.getByRole("button", { name: "Date Last 7 days" })).toHaveFocus();
  });

  it("moves focus to a remaining row, then the input, when the focused row's option goes", async () => {
    const user = userEvent.setup();
    const [date, platform] = makeOptions();
    const { rerender } = render(<Controlled filterOptions={[date, platform]} />);

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Date Last 7 days" })).toHaveFocus();

    rerender(<Controlled filterOptions={[platform]} />);
    expect(screen.getByRole("button", { name: "Platform" })).toHaveFocus();

    rerender(<Controlled filterOptions={[]} />);
    expect(screen.getByRole("searchbox", { name: "Search" })).toHaveFocus();
  });

  it("leaves focus alone after Escape when the options change later", async () => {
    const user = userEvent.setup();
    const options = makeOptions();
    const { rerender } = render(
      <>
        <Controlled filterOptions={options} />
        <button type="button">Elsewhere</button>
      </>,
    );

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Escape}");
    act(() => screen.getByRole("button", { name: "Elsewhere" }).focus());
    rerender(
      <>
        <Controlled filterOptions={[...options]} />
        <button type="button">Elsewhere</button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Elsewhere" })).toHaveFocus();
  });

  it("moves focus to the input when the focused Clear all goes with the last filter", async () => {
    const user = userEvent.setup();
    const props = { clearFiltersLabel: "Clear all", onClearFilters: vi.fn(), filterOptions: [] };
    const { rerender } = render(<Controlled filters={makeFilters()} {...props} />);

    await user.click(combobox());
    const list = await screen.findByRole("dialog", { name: "Add a filter" });
    await user.keyboard("{ArrowDown}");
    expect(within(list).getByRole("button", { name: "Clear all" })).toHaveFocus();
    rerender(<Controlled filters={[]} {...props} />);

    expect(screen.getByRole("searchbox", { name: "Search" })).toHaveFocus();
  });

  it("closes the list on a click outside the field", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Controlled filterOptions={makeOptions()} />
        <p>Outside</p>
      </>,
    );

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.click(screen.getByText("Outside"));

    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
  });

  it("calls the picked option's onSelect and closes the list", async () => {
    const user = userEvent.setup();
    const date = { id: "date", label: "Date", onSelect: vi.fn() };
    const platform = { id: "platform", label: "Platform", onSelect: vi.fn() };
    render(<Controlled filterOptions={[date, platform]} />);

    await user.click(combobox());
    await user.click(await screen.findByRole("button", { name: "Platform" }));

    expect(platform.onSelect).toHaveBeenCalledTimes(1);
    expect(date.onSelect).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
  });

  it("moves into the list with Arrow Down", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("button", { name: "Date Last 7 days" })).toHaveFocus();
  });

  it("has no accessibility violations with the list open", async () => {
    const user = userEvent.setup();
    const { baseElement } = render(
      <main>
        <Controlled filterOptions={makeOptions()} />
      </main>,
    );

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });

    expect(await axe(baseElement)).toHaveNoViolations();
  });

  it("returns focus to the input when Escape closes the list from inside it", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    await screen.findByRole("dialog", { name: "Add a filter" });
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
    expect(combobox()).toHaveFocus();
  });

  it("closes the list when the person types, and reopens it with Arrow Down", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    await user.type(combobox(), "a");
    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
    expect(combobox()).toHaveValue("a");
    await user.keyboard("{ArrowDown}");

    expect(await screen.findByRole("dialog", { name: "Add a filter" })).toBeInTheDocument();
  });

  it("keeps the input and its focus when the options go from none to some", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Controlled filterOptions={[]} />);
    const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "Search" });

    await user.type(input, "bio");
    rerender(<Controlled filterOptions={makeOptions()} />);

    expect(combobox()).toBe(input);
    expect(combobox()).toHaveFocus();
    expect(combobox()).toHaveValue("bio");
  });

  it("returns focus to the input after a row is picked", async () => {
    const user = userEvent.setup();
    render(<Controlled filterOptions={makeOptions()} />);

    await user.click(combobox());
    await user.click(await screen.findByRole("button", { name: "Platform" }));

    expect(combobox()).toHaveFocus();
    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();
  });

  it("offers Clear all when it is the only row, and does not reopen by itself", async () => {
    const user = userEvent.setup();
    const props = {
      filters: makeFilters(),
      clearFiltersLabel: "Clear all",
      onClearFilters: vi.fn(),
    };
    const { rerender } = render(<Controlled filterOptions={[]} {...props} />);

    await user.click(combobox());
    const list = await screen.findByRole("dialog", { name: "Add a filter" });
    expect(within(list).getByRole("button", { name: "Clear all" })).toBeInTheDocument();
    rerender(<Controlled filterOptions={[]} {...props} filters={[]} />);
    rerender(<Controlled filterOptions={[]} {...props} />);
    expect(screen.queryByRole("dialog", { name: "Add a filter" })).not.toBeInTheDocument();

    await user.click(combobox());
    await user.click(
      within(await screen.findByRole("dialog", { name: "Add a filter" })).getByRole("button", {
        name: "Clear all",
      }),
    );
    expect(props.onClearFilters).toHaveBeenCalledTimes(1);
  });
});
