import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  Table,
  TableBody,
  TableCard,
  TableCell,
  TableCellContent,
  TableHead,
  TableHeader,
  TableMediaThumbnail,
  TableMediaTile,
  TableRow,
  TableRowButton,
  TableScrollArea,
  TableSortLabel,
  TableToolbar,
  TableToolbarAction,
  TableToolbarButton,
  TableToolbarSearch,
  TableTruncatedText,
} from "./Table";

afterEach(() => {
  vi.restoreAllMocks();
});

const mockTextWidths = ({
  scrollWidth,
  clientWidth,
}: {
  scrollWidth: number;
  clientWidth: number;
}) => {
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(scrollWidth);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(clientWidth);
};

describe("Table", () => {
  describe("API", () => {
    it("applies custom className on TableCard", () => {
      render(
        <TableCard className="table-surface" data-testid="card">
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>A</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const card = screen.getByTestId("card");
      expect(card).toHaveClass("table-surface");
      expect(card).toHaveClass("rounded-sm");
      expect(card).toHaveClass("border-[0.5px]");
      expect(card).toHaveClass("border-border-primary");
    });

    it("renders body cells at the default 40px height with 12px type", () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Value</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const cell = container.querySelector("td");
      expect(cell).toHaveClass("h-10");
      expect(cell).toHaveClass("typography-description-12px-regular");
      expect(cell).toHaveClass("border-b-[0.5px]");
    });

    it("renders body cells at 56px when TableCard size is lg", () => {
      const { container } = render(
        <TableCard size="lg">
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Value</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const cell = container.querySelector("td");
      expect(cell).toHaveClass("h-14");
    });

    it("keeps body cells at 40px when TableCard size is condensed", () => {
      const { container } = render(
        <TableCard size="condensed">
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Value</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const cell = container.querySelector("td");
      expect(cell).toHaveClass("h-10");
    });

    it("makes body cells 48px when TableCard size is comfortable", () => {
      const { container } = render(
        <TableCard size="comfortable">
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Value</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const cell = container.querySelector("td");
      expect(cell).toHaveClass("h-12");
      expect(cell).not.toHaveClass("h-10");
    });

    it("uses 12px header typography at every size", () => {
      const { container } = render(
        <TableCard size="condensed">
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Column</TableHead>
                </TableRow>
              </TableHeader>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const th = container.querySelector("th");
      expect(th).toHaveClass("typography-description-12px-regular");
    });

    it("styles the scrollport scrollbar when showScrollbar is set", () => {
      const { container } = render(
        <TableScrollArea showScrollbar>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Value</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableScrollArea>,
      );
      const scrollport = container.querySelector("[data-table-scrollport]");
      expect(scrollport).toHaveClass("[scrollbar-width:thin]");
      expect(scrollport).toHaveClass("overflow-auto");
    });

    it("reserves scrollbar room only while the table is wider than its card", () => {
      const area = (
        <TableScrollArea showScrollbar>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Value</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableScrollArea>
      );
      const narrow = render(area);
      const narrowScrollport = narrow.container.querySelector("[data-table-scrollport]");
      expect(narrowScrollport).toHaveClass("[scrollbar-width:thin]");
      expect(narrowScrollport).not.toHaveClass("pb-3");
      narrow.unmount();

      const scrollWidth = vi
        .spyOn(HTMLElement.prototype, "scrollWidth", "get")
        .mockReturnValue(900);
      const clientWidth = vi
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockReturnValue(400);
      const wide = render(area);
      expect(wide.container.querySelector("[data-table-scrollport]")).toHaveClass("pb-3");
      scrollWidth.mockRestore();
      clientWidth.mockRestore();
    });

    it("adds and removes scrollbar room when the table is resized", () => {
      const callbacks: ResizeObserverCallback[] = [];
      vi.stubGlobal(
        "ResizeObserver",
        class {
          constructor(callback: ResizeObserverCallback) {
            callbacks.push(callback);
          }
          observe() {}
          unobserve() {}
          disconnect() {}
        },
      );
      const scrollWidth = vi
        .spyOn(HTMLElement.prototype, "scrollWidth", "get")
        .mockReturnValue(400);
      const clientWidth = vi
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockReturnValue(400);
      const resize = (width: number) => {
        scrollWidth.mockReturnValue(width);
        act(() => {
          for (const callback of callbacks) {
            callback([], {} as ResizeObserver);
          }
        });
      };

      const { container } = render(
        <TableScrollArea showScrollbar>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Value</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableScrollArea>,
      );
      const scrollport = container.querySelector("[data-table-scrollport]");
      expect(scrollport).toHaveClass("[scrollbar-width:thin]");
      expect(scrollport).not.toHaveClass("pb-3");

      resize(900);
      expect(scrollport).toHaveClass("pb-3");

      resize(400);
      expect(scrollport).not.toHaveClass("pb-3");

      scrollWidth.mockRestore();
      clientWidth.mockRestore();
      vi.unstubAllGlobals();
    });

    it("pins the header row's cells, not row headers in the body", () => {
      render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader data-testid="header">
                <TableRow>
                  <TableHead>Column</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableHead scope="row">Row header</TableHead>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      expect(screen.getByTestId("header")).toHaveClass(
        "[&_th]:sticky",
        "[&_th]:top-0",
        "[&_th]:z-10",
      );
      expect(screen.getByRole("columnheader", { name: "Column" })).toBeInTheDocument();
      expect(screen.getByRole("rowheader", { name: "Row header" })).not.toHaveClass("sticky");
    });

    it("measures a table that replaces a placeholder after mount", async () => {
      const observed = new Set<Element>();
      vi.stubGlobal(
        "ResizeObserver",
        class {
          observe(element: Element) {
            observed.add(element);
          }
          unobserve() {}
          disconnect() {
            observed.clear();
          }
        },
      );
      const scrollWidth = vi
        .spyOn(HTMLElement.prototype, "scrollWidth", "get")
        .mockReturnValue(400);
      const clientWidth = vi
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockReturnValue(400);

      const { container, rerender } = render(
        <TableScrollArea showScrollbar>
          <div>Loading</div>
        </TableScrollArea>,
      );
      const scrollport = container.querySelector("[data-table-scrollport]");
      expect(scrollport).not.toHaveClass("pb-3");

      scrollWidth.mockReturnValue(900);
      rerender(
        <TableScrollArea showScrollbar>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>Value</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableScrollArea>,
      );

      await waitFor(() => expect(scrollport).toHaveClass("pb-3"));
      expect(observed.has(container.querySelector("table") as Element)).toBe(true);

      scrollWidth.mockRestore();
      clientWidth.mockRestore();
      vi.unstubAllGlobals();
    });

    it("lets the scroll area take the card's height and scroll vertically", () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea data-testid="area">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>Value</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      expect(screen.getByTestId("area")).toHaveClass("min-h-0", "flex-auto");
      expect(container.querySelector("[data-table-scrollport]")).toHaveClass(
        "min-h-0",
        "flex-auto",
        "overflow-auto",
      );
    });

    it("fills the 32px header with the table row surface and secondary text", () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Column</TableHead>
                </TableRow>
              </TableHeader>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const th = container.querySelector("th");
      expect(th).toHaveClass("bg-surface-table-row");
      expect(th).toHaveClass("text-content-secondary");
      expect(th).toHaveClass("h-8");
    });

    it("wraps cell text by default and keeps it on one line with nowrap", () => {
      const { container } = render(
        <table>
          <tbody>
            <TableRow>
              <TableCell>Long reason text</TableCell>
              <TableCell nowrap>Jun 11, 2026</TableCell>
            </TableRow>
          </tbody>
        </table>,
      );
      const [wrapping, single] = Array.from(container.querySelectorAll("td"));
      expect(wrapping).not.toHaveClass("whitespace-nowrap");
      expect(single).toHaveClass("whitespace-nowrap");
    });

    it("zeroes the bottom border on cells in the final body row", () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>First</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Last</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const tbody = container.querySelector("tbody");
      expect(tbody).toHaveClass("[&_tr:last-child_td]:border-b-0");
    });

    it("gives interactive rows a hover and keyboard-focus fill and leaves other rows flat", () => {
      render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableBody>
                <TableRow interactive data-testid="interactive">
                  <TableCell>Opens</TableCell>
                </TableRow>
                <TableRow data-testid="static">
                  <TableCell>Static</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      expect(screen.getByTestId("interactive")).toHaveClass("hover:bg-background-secondary");
      expect(screen.getByTestId("interactive")).toHaveClass(
        "has-[:focus-visible]:bg-background-secondary",
      );
      expect(screen.getByTestId("interactive")).toHaveClass("cursor-pointer");
      expect(screen.getByTestId("interactive")).toHaveClass("duration-200", "ease-in-out");
      expect(screen.getByTestId("static")).toBeInTheDocument();
      expect(screen.getByTestId("static")).not.toHaveClass("hover:bg-background-secondary");
      expect(screen.getByTestId("static")).not.toHaveClass(
        "has-[:focus-visible]:bg-background-secondary",
      );
    });

    it("applies checkbox column preset on TableHead when intent is checkbox", () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead intent="checkbox">x</TableHead>
                </TableRow>
              </TableHeader>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      const th = container.querySelector("th");
      expect(th).toHaveClass("w-px");
      expect(th).toHaveClass("pr-0");
    });

    it("shows the sort arrows, active direction highlighted, only when sorted", () => {
      const { container, rerender } = render(<TableSortLabel>Title</TableSortLabel>);
      expect(screen.getByText("Title")).not.toHaveClass("text-content-primary");
      expect(container.querySelector("svg")).toBeNull();

      rerender(<TableSortLabel direction="desc">Title</TableSortLabel>);
      expect(screen.getByText("Title")).toHaveClass("text-content-primary");
      const [up, down] = Array.from(container.querySelectorAll("path"));
      expect(up).toHaveClass("stroke-icons-tertiary");
      expect(down).toHaveClass("stroke-current");
    });

    it("renders TableSortLabel as a span without onClick", () => {
      const { container } = render(<TableSortLabel direction="asc">Title</TableSortLabel>);
      expect(screen.queryByRole("button")).toBeNull();
      expect(container.firstElementChild?.tagName).toBe("SPAN");
    });

    it("renders TableSortLabel as a button that fires onClick", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      render(
        <TableSortLabel direction="asc" onClick={onClick}>
          Title
        </TableSortLabel>,
      );
      const button = screen.getByRole("button", { name: "Title" });
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveClass("text-content-primary");
      expect(button.querySelector("svg")).not.toBeNull();
      await user.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("activates the TableSortLabel button with Enter and Space", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      render(<TableSortLabel onClick={onClick}>Title</TableSortLabel>);
      await user.tab();
      expect(screen.getByRole("button", { name: "Title" })).toHaveFocus();
      await user.keyboard("{Enter}");
      await user.keyboard(" ");
      expect(onClick).toHaveBeenCalledTimes(2);
    });

    it("forwards the ref to the TableSortLabel button", () => {
      const ref = { current: null as HTMLButtonElement | null };
      render(
        <TableSortLabel ref={ref} onClick={() => {}}>
          Title
        </TableSortLabel>,
      );
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it("renders TableCellContent primary + secondary lines", () => {
      render(<TableCellContent primary="Product Name" secondary="SKU-00321" />);
      expect(screen.getByText("Product Name")).toHaveClass("typography-description-12px-semibold");
      expect(screen.getByText("SKU-00321")).toHaveClass("typography-description-12px-regular");
    });

    it("marks media so its row grows, at 40px by default", () => {
      const { container } = render(
        <table>
          <tbody>
            <TableRow>
              <TableCell>
                <TableMediaThumbnail src="https://example.com/image.jpg" alt="" />
              </TableCell>
              <TableCell>
                <TableMediaTile>X</TableMediaTile>
              </TableCell>
            </TableRow>
          </tbody>
        </table>,
      );
      expect(container.querySelectorAll("[data-table-media]")).toHaveLength(2);
      expect(container.querySelector(".size-10.rounded-xs img")).not.toBeNull();
      expect(container.querySelector("tr")).toHaveClass("[&:has([data-table-media])>td]:h-14");
    });

    it("drops the tile border and fill when TableMediaTile fills", () => {
      const { rerender } = render(<TableMediaTile>X</TableMediaTile>);
      expect(screen.getByText("X")).toHaveClass("bg-surface-table-row");

      rerender(<TableMediaTile fill>X</TableMediaTile>);
      expect(screen.getByText("X")).not.toHaveClass("bg-surface-table-row");
      expect(screen.getByText("X")).toHaveClass("[&>*]:size-full");
    });

    it("keeps the row at 40px for a 32px thumbnail", () => {
      const { container } = render(
        <TableMediaThumbnail size="32" src="https://example.com/image.jpg" alt="" />,
      );
      expect(container.querySelector(".size-8")).not.toBeNull();
      expect(container.querySelector("[data-table-media]")).toBeNull();
    });

    it("renders TableMediaThumbnail at 32px with the small radius", () => {
      const { container } = render(
        <TableMediaThumbnail size="32" src="https://example.com/image.jpg" alt="" />,
      );
      const frame = container.querySelector(".size-8");
      expect(frame).not.toBeNull();
      expect(frame).toHaveClass("rounded-xs");
    });
  });

  describe("TableToolbar", () => {
    it("puts search on the left and the actions in the right group", () => {
      render(
        <TableToolbar
          search={
            <TableToolbarSearch
              value=""
              onValueChange={() => {}}
              placeholder="Search"
              clearLabel="Clear search"
            />
          }
        >
          <TableToolbarAction>Filters</TableToolbarAction>
        </TableToolbar>,
      );
      const search = screen.getByRole("searchbox", { name: "Search" });
      const action = screen.getByRole("button", { name: "Filters" });
      expect(search.closest("label")?.parentElement?.nextElementSibling).toContainElement(action);
      expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();
    });

    it("reports typing and clearing through onValueChange", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { rerender } = render(
        <TableToolbarSearch
          value=""
          onValueChange={onValueChange}
          placeholder="Search"
          clearLabel="Clear search"
        />,
      );
      await user.type(screen.getByRole("searchbox", { name: "Search" }), "a");
      expect(onValueChange).toHaveBeenCalledWith("a");

      rerender(
        <TableToolbarSearch
          value="abc"
          onValueChange={onValueChange}
          placeholder="Search"
          clearLabel="Clear search"
        />,
      );
      await user.click(screen.getByRole("button", { name: "Clear search" }));
      expect(onValueChange).toHaveBeenLastCalledWith("");
    });

    it("keeps the action label as its name while hiding it below md", () => {
      render(<TableToolbarAction>Filters</TableToolbarAction>);
      expect(screen.getByText("Filters")).toHaveClass("max-md:sr-only");
      expect(screen.getByRole("button", { name: "Filters" })).toBeInTheDocument();
    });

    it("squares the toolbar button to 24px with 12px type", () => {
      render(<TableToolbarButton>Create New</TableToolbarButton>);
      const button = screen.getByRole("button", { name: "Create New" });
      expect(button).toHaveClass("h-6");
      expect(button).toHaveClass("rounded-xs");
      expect(button).not.toHaveClass("rounded-full");
      expect(button).toHaveClass("typography-description-12px-semibold");
    });

    it("renders the row button as a 24px squared secondary button", () => {
      render(<TableRowButton>Copy</TableRowButton>);
      const button = screen.getByRole("button", { name: "Copy" });
      expect(button).toHaveClass("h-6");
      expect(button).toHaveClass("rounded-xs");
      expect(button).not.toHaveClass("rounded-full");
      expect(button).toHaveClass("bg-buttons-secondary-default");
      expect(button).toHaveClass("typography-description-12px-semibold");
    });

    it("leaves text that fits as plain text with no tab stop", () => {
      mockTextWidths({ scrollWidth: 80, clientWidth: 80 });
      render(<TableTruncatedText>Short name</TableTruncatedText>);
      const text = screen.getByText("Short name");
      expect(text).toHaveClass("truncate");
      expect(text).not.toHaveAttribute("tabindex");
    });

    it("shows cut text whole in a tooltip on hover", async () => {
      mockTextWidths({ scrollWidth: 400, clientWidth: 160 });
      const user = userEvent.setup();
      const long = "Weekend special: 50% off my full gallery for the next 24 hours";
      render(<TableTruncatedText maxChars={20}>{long}</TableTruncatedText>);
      const text = screen.getByText(long);
      expect(text).toHaveStyle({ maxWidth: "20ch" });
      expect(text).toHaveAttribute("tabindex", "0");
      await user.hover(text);
      expect(await screen.findByRole("tooltip")).toHaveTextContent(long);
    });

    it("offers the tooltip for short text cut by a narrow column", async () => {
      mockTextWidths({ scrollWidth: 120, clientWidth: 60 });
      const user = userEvent.setup();
      render(<TableTruncatedText>WWWWWWWWWW</TableTruncatedText>);
      const text = screen.getByText("WWWWWWWWWW");
      expect(text).toHaveAttribute("tabindex", "0");
      await user.hover(text);
      expect(await screen.findByRole("tooltip")).toHaveTextContent("WWWWWWWWWW");
    });

    it("marks an active action and keeps its icon secondary", () => {
      const { rerender } = render(<TableToolbarAction>Advanced</TableToolbarAction>);
      const button = () => screen.getByRole("button", { name: "Advanced" });
      const icon = () => button().querySelector("span[aria-hidden]");
      expect(button()).not.toHaveAttribute("data-active");
      expect(icon()).toHaveClass("text-icons-secondary");

      rerender(<TableToolbarAction active>Advanced</TableToolbarAction>);
      expect(button()).toHaveAttribute("data-active");
      expect(icon()).toHaveClass("text-icons-secondary");
      expect(icon()).not.toHaveClass("text-brand-primary-default");
    });

    it("keeps the state attribute a trigger sets", () => {
      render(
        <TableToolbarAction data-state="open" active>
          Advanced
        </TableToolbarAction>,
      );
      expect(screen.getByRole("button", { name: "Advanced" })).toHaveAttribute(
        "data-state",
        "open",
      );
    });
  });

  describe("accessibility", () => {
    it("has no accessibility violations", async () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Column</TableHead>
                  <TableHead>
                    <TableSortLabel direction="asc">Sortable</TableSortLabel>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Cell A</TableCell>
                  <TableCell>Cell B</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it("has no accessibility violations with a clickable TableSortLabel and aria-sort", async () => {
      const { container } = render(
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead aria-sort="ascending">
                    <TableSortLabel direction="asc" onClick={() => {}}>
                      Sortable
                    </TableSortLabel>
                  </TableHead>
                  <TableHead aria-sort="none">
                    <TableSortLabel onClick={() => {}}>Other</TableSortLabel>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Cell A</TableCell>
                  <TableCell>Cell B</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
