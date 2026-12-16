import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { expect, userEvent, within } from "storybook/test";
import { themeModes } from "../../../.storybook/chromaticModes";
import { DownloadIcon } from "../Icons/DownloadIcon";
import { PlusIcon } from "../Icons/PlusIcon";
import { SettingsIcon } from "../Icons/SettingsIcon";
import { TableToolbar, TableToolbarAction, TableToolbarButton, TableToolbarSearch } from "./Table";

const meta = {
  title: "Components/Table/TableToolbarSearchFilters",
  component: TableToolbarSearch,
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library",
    },
    chromatic: {
      modes: {
        ...themeModes(),
        ...themeModes("-mobile", { viewport: 375 }),
        ...themeModes("-mobile-320", { viewport: 320 }),
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof TableToolbarSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

const APPLIED = [
  { id: "platform", label: "Platform", value: "Instagram, YouTube" },
  { id: "tag", label: "Tag", value: "Launch" },
  { id: "date", label: "Date", value: "Last 7 days" },
];

function ToolbarWithActions({ actions, initialQuery }: { actions: 2 | 3; initialQuery: string }) {
  const [query, setQuery] = React.useState(initialQuery);
  const [applied, setApplied] = React.useState(APPLIED);
  return (
    <div data-testid="toolbar-frame">
      <TableToolbar
        search={
          <TableToolbarSearch
            value={query}
            onValueChange={setQuery}
            placeholder="Search"
            clearLabel="Clear search"
            filters={applied.map(({ id, label, value }) => ({
              id,
              name: `${label} is`,
              value,
              removeLabel: `Remove ${label} filter`,
              onRemove: () => setApplied((current) => current.filter((item) => item.id !== id)),
            }))}
            formatHiddenFilters={(count) => `${count} more filters`}
            clearFiltersLabel="Clear all"
            onClearFilters={() => setApplied([])}
          />
        }
      >
        {actions === 3 && <TableToolbarAction icon={<DownloadIcon />}>Export</TableToolbarAction>}
        <TableToolbarAction icon={<SettingsIcon />}>View</TableToolbarAction>
        <TableToolbarButton aria-label="Create">
          <PlusIcon className="size-4" />
        </TableToolbarButton>
      </TableToolbar>
    </div>
  );
}

export const WithToolbarActions: Story = {
  name: "With toolbar actions",
  args: { value: "", onValueChange: () => {}, clearLabel: "Clear search" },
  render: () => <ToolbarWithActions actions={2} initialQuery="" />,
};

export const CrowdedToolbar: Story = {
  name: "Crowded toolbar with a query",
  args: { value: "", onValueChange: () => {}, clearLabel: "Clear search" },
  render: () => <ToolbarWithActions actions={3} initialQuery="bio" />,
};

export const WithFilterOptions: Story = {
  name: "With filter options",
  args: { value: "", onValueChange: () => {}, clearLabel: "Clear search" },
  parameters: { chromatic: { cropToViewport: true } },
  render: function WithFilterOptionsStory() {
    const [query, setQuery] = React.useState("");
    const [applied, setApplied] = React.useState(APPLIED.slice(0, 1));
    const currentValue = (id: string) => applied.find((item) => item.id === id)?.value ?? "All";
    return (
      <div className="max-w-md">
        <TableToolbar
          search={
            <TableToolbarSearch
              value={query}
              onValueChange={setQuery}
              placeholder="Search and filter"
              clearLabel="Clear search"
              filters={applied.map(({ id, label, value }) => ({
                id,
                name: `${label} is`,
                value,
                removeLabel: `Remove ${label} filter`,
                onRemove: () => setApplied((current) => current.filter((item) => item.id !== id)),
              }))}
              formatHiddenFilters={(count) => `${count} more filters`}
              clearFiltersLabel="Clear all"
              onClearFilters={() => setApplied([])}
              filterOptionsLabel="Add a filter"
              filterOptions={APPLIED.map((item) => ({
                id: item.id,
                label: item.label,
                value: currentValue(item.id),
                onSelect: () =>
                  setApplied((current) =>
                    current.some((applied) => applied.id === item.id)
                      ? current
                      : [...current, item],
                  ),
              }))}
            />
          }
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("combobox", { name: "Search and filter" }),
    );
    const list = await within(document.body).findByRole("dialog", { name: "Add a filter" });
    await expect(within(list).getByRole("button", { name: "Tag All" })).toBeInTheDocument();
  },
};

const LONG_FILTERS = [
  { id: "platform", label: "Platform", value: "Instagram, TikTok, YouTube, Snapchat" },
  { id: "tag", label: "Tag", value: "Launch" },
];

/**
 * On a phone the first filter is cut to the room left, and "+1" counts the filter after it. The
 * toolbar is fixed at 343px, a 375px phone less the padded layout, so the play asserts the same
 * layout at any viewport, and only the 375px Chromatic mode is captured.
 */
export const LongFilterOnPhone: Story = {
  name: "Long filter on a phone",
  args: { value: "", onValueChange: () => {}, clearLabel: "Clear search" },
  parameters: {
    chromatic: {
      modes: {
        light: { disable: true },
        dark: { disable: true },
        "light-mobile-320": { disable: true },
        "dark-mobile-320": { disable: true },
      },
    },
  },
  render: function LongFilterOnPhoneStory() {
    const [query, setQuery] = React.useState("");
    return (
      <div className="w-[343px]">
        <TableToolbar
          search={
            <TableToolbarSearch
              value={query}
              onValueChange={setQuery}
              placeholder="Search"
              clearLabel="Clear search"
              filters={LONG_FILTERS.map(({ id, label, value }) => ({
                id,
                name: `${label} is`,
                value,
                removeLabel: `Remove ${label} filter`,
                onRemove: () => {},
              }))}
              formatHiddenFilters={(count) => `${count} more ${count === 1 ? "filter" : "filters"}`}
            />
          }
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const remove = canvas.getByRole("button", { name: "Remove Platform filter" });
    await expect(remove).toBeVisible();
    await expect(canvas.getByRole("button", { name: "1 more filter" })).toBeVisible();
    const tag = remove.closest<HTMLElement>("[data-testid='tag']");
    await expect(tag).not.toHaveClass("shrink-0");
    const text = tag?.querySelector<HTMLElement>(".truncate");
    await expect(text && text.scrollWidth > text.clientWidth).toBe(true);
  },
};
