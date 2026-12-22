import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { expect, within } from "storybook/test";
import { Avatar } from "../Avatar/Avatar";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Chip } from "../Chip/Chip";
import { IconButton } from "../IconButton/IconButton";
import { AISettingsIcon } from "../Icons/AISettingsIcon";
import { ChevronDownIcon } from "../Icons/ChevronDownIcon";
import { CopyIcon } from "../Icons/CopyIcon";
import { MoreIcon } from "../Icons/MoreIcon";
import { MoreVerticalIcon } from "../Icons/MoreVerticalIcon";
import { SettingsIcon } from "../Icons/SettingsIcon";
import { ShareIcon } from "../Icons/ShareIcon";
import { TrashBinIcon } from "../Icons/TrashBinIcon";
import { UsersIcon } from "../Icons/UsersIcon";
import { Pill } from "../Pill/Pill";
import {
  Table,
  TableBody,
  TableCard,
  TableCell,
  TableCellContent,
  TableCellGroup,
  TableHead,
  TableHeader,
  TableMediaThumbnail,
  TableMediaTile,
  TablePillProgressLayout,
  TableProgressTrack,
  TableRow,
  TableRowButton,
  TableScrollArea,
  TableSortLabel,
  TableStackedText,
  TableToolbar,
  TableToolbarAction,
  TableToolbarButton,
  TableToolbarSearch,
  TableTruncatedText,
} from "./Table";
import { TableCardPagination } from "./TablePagination";

const TABLE_MEDIA_SRC =
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=112&h=160&fit=crop";

const V2_FIGMA_URL =
  "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=18411-85630";

const meta = {
  title: "Components/Table",
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: V2_FIGMA_URL,
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

type ProductRow = {
  name: string;
  created: string;
  price: string;
  purchases: string;
  status: { label: "Active" | "Inactive" | "Warning"; variant: "green" | "red" | "gold" };
};

const PRODUCT_ROWS: ProductRow[] = [
  {
    name: "Product Name",
    created: "16 May, 01:15 AM",
    price: "$5.99 / month",
    purchases: "$0.00",
    status: { label: "Active", variant: "green" },
  },
  {
    name: "Product Name",
    created: "16 May, 01:15 AM",
    price: "$5.99 / month",
    purchases: "$0.00",
    status: { label: "Active", variant: "green" },
  },
  {
    name: "Product Name",
    created: "16 May, 01:15 AM",
    price: "$5.99 / month",
    purchases: "$156.25",
    status: { label: "Inactive", variant: "red" },
  },
  {
    name: "Product Name",
    created: "16 May, 01:15 AM",
    price: "$5.99 / month",
    purchases: "$0.00",
    status: { label: "Warning", variant: "gold" },
  },
];

function ProductTable({
  showScrollbar = false,
  interactive = false,
}: {
  showScrollbar?: boolean;
  interactive?: boolean;
}) {
  return (
    <TableCard size="condensed" className="max-w-[1050px]">
      <TableScrollArea showScrollbar={showScrollbar}>
        <Table className={showScrollbar ? "min-w-[1026px]" : undefined}>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Thumbnail</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Purchases</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRODUCT_ROWS.map((row, index) => (
              <TableRow key={`${row.name}-${index}`} interactive={interactive}>
                <TableCell intent="sideLabel">{row.name}</TableCell>
                <TableCell>
                  <TableCellGroup>
                    <TableMediaThumbnail size="32" src={TABLE_MEDIA_SRC} alt="" />
                    <ChevronDownIcon className="size-4 shrink-0 text-content-primary" aria-hidden />
                  </TableCellGroup>
                </TableCell>
                <TableCell>{row.created}</TableCell>
                <TableCell>{row.price}</TableCell>
                <TableCell>{row.purchases}</TableCell>
                <TableCell>
                  <Pill variant={row.status.variant}>{row.status.label}</Pill>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScrollArea>
    </TableCard>
  );
}

export const Default: Story = {
  name: "Default",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=19745-19567",
    },
  },
  render: () => <ProductTable />,
};

export const InteractiveRows: Story = {
  name: "Interactive rows",
  render: () => <ProductTable interactive />,
};

export const WithScrollIndicator: Story = {
  name: "With scroll indicator",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=19745-19567",
    },
  },
  render: () => (
    <div className="max-w-2xl">
      <ProductTable showScrollbar />
    </div>
  ),
};

export const FixedHeight: Story = {
  name: "Fixed height (rows scroll under the header)",
  render: function FixedHeightStory() {
    const [page, setPage] = React.useState(1);
    const rows = [...PRODUCT_ROWS, ...PRODUCT_ROWS, ...PRODUCT_ROWS];
    return (
      <TableCard size="condensed" className="h-80 max-w-3xl">
        <TableScrollArea showScrollbar>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow key={`${row.name}-${index}`}>
                  <TableCell intent="sideLabel">{row.name}</TableCell>
                  <TableCell>{row.created}</TableCell>
                  <TableCell>{row.price}</TableCell>
                  <TableCell>
                    <Pill variant={row.status.variant}>{row.status.label}</Pill>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableScrollArea>
        <TableCardPagination
          page={page}
          pageCount={3}
          onPageChange={setPage}
          pageSize={12}
          pageSizeOptions={[12, 25, 50]}
          onPageSizeChange={() => {}}
        />
      </TableCard>
    );
  },
};

export const WithToolbar: Story = {
  name: "With toolbar and pagination",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=9561-6318",
    },
  },
  render: function WithToolbarStory() {
    const [query, setQuery] = React.useState("");
    const [advanced, setAdvanced] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(10);
    return (
      <div className="flex max-w-4xl flex-col gap-2">
        <TableToolbar
          search={
            <TableToolbarSearch
              value={query}
              onValueChange={setQuery}
              placeholder="Search"
              clearLabel="Clear search"
            />
          }
        >
          <TableToolbarAction>All</TableToolbarAction>
          <TableToolbarAction
            active={advanced}
            aria-pressed={advanced}
            icon={<AISettingsIcon />}
            onClick={() => setAdvanced((value) => !value)}
          >
            Advanced
          </TableToolbarAction>
          <TableToolbarAction icon={<SettingsIcon />}>Filters</TableToolbarAction>
          <TableToolbarButton>Create New</TableToolbarButton>
        </TableToolbar>
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead intent="checkbox">
                    <Checkbox size="16" aria-label="Select all rows" />
                  </TableHead>
                  <TableHead>
                    <TableSortLabel direction="asc">Name</TableSortLabel>
                  </TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCT_ROWS.map((row, index) => (
                  <TableRow key={`${row.name}-${index}`}>
                    <TableCell intent="checkbox">
                      <Checkbox size="16" aria-label={`Select ${row.name} ${index + 1}`} />
                    </TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell nowrap>{row.created}</TableCell>
                    <TableCell nowrap>{row.price}</TableCell>
                    <TableCell>
                      <Pill variant={row.status.variant}>{row.status.label}</Pill>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableScrollArea>
          <TableCardPagination
            page={page}
            pageCount={12}
            onPageChange={setPage}
            pageSize={pageSize}
            pageSizeOptions={[10, 25, 50]}
            onPageSizeChange={setPageSize}
          />
        </TableCard>
      </div>
    );
  },
};

const APPLIED_FILTERS = [
  { id: "platform", label: "Platform", value: "Instagram, YouTube" },
  { id: "tag", label: "Tag", value: "Launch" },
  { id: "date", label: "Date", value: "Yesterday" },
];

export const WithSearchFilters: Story = {
  name: "With search filters",
  render: function WithSearchFiltersStory() {
    const [query, setQuery] = React.useState("");
    const [applied, setApplied] = React.useState(APPLIED_FILTERS);
    return (
      <div data-testid="toolbar-frame" className="max-w-4xl">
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
        />
      </div>
    );
  },
};

export const WithMedia: Story = {
  name: "With media",
  render: () => (
    <TableCard className="max-w-3xl">
      <TableScrollArea>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Media</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Note</TableHead>
              <TableHead aria-label="Actions" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRODUCT_ROWS.map((row, index) => (
              <TableRow key={`${row.name}-${index}`}>
                <TableCell>
                  <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" />
                </TableCell>
                <TableCell>
                  <TableCellGroup className="gap-2">
                    <TableMediaTile>
                      <ShareIcon size={16} />
                    </TableMediaTile>
                    <TableCellContent primary="Link" secondary={row.created} />
                  </TableCellGroup>
                </TableCell>
                <TableCell>
                  <Pill variant={row.status.variant}>{row.status.label}</Pill>
                </TableCell>
                <TableCell>{row.created}</TableCell>
                <TableCell nowrap>
                  <TableTruncatedText>
                    Weekend special: 50% off my full gallery for the next 24 hours
                  </TableTruncatedText>
                </TableCell>
                <TableCell nowrap>
                  <TableRowButton leftIcon={<CopyIcon size={16} filled />}>Copy</TableRowButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScrollArea>
    </TableCard>
  ),
};

export const RowActions: Story = {
  name: "Row actions",
  render: () => (
    <TableCard className="max-w-3xl">
      <TableScrollArea>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Note</TableHead>
              <TableHead aria-label="Actions" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell nowrap>Main link</TableCell>
              <TableCell nowrap>
                <TableTruncatedText>
                  Weekend special: 50% off my full gallery for the next 24 hours
                </TableTruncatedText>
              </TableCell>
              <TableCell nowrap>
                <TableRowButton leftIcon={<CopyIcon filled />}>Copy</TableRowButton>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell nowrap>Trial</TableCell>
              <TableCell nowrap>
                <TableTruncatedText>Short note</TableTruncatedText>
              </TableCell>
              <TableCell nowrap>
                <TableRowButton leftIcon={<CopyIcon filled />}>Copy</TableRowButton>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableScrollArea>
    </TableCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getAllByRole("button", { name: "Copy" }).at(0)?.querySelector("svg");
    await expect(icon?.getBoundingClientRect().width).toBe(16);
    await expect(icon?.getBoundingClientRect().height).toBe(16);
    await expect(canvas.getByText(/^Weekend special/)).toHaveAttribute("tabindex", "0");
    await expect(canvas.getByText("Short note")).not.toHaveAttribute("tabindex");
  },
};

export const Sortable: Story = {
  name: "Sortable header",
  render: function SortableStory() {
    type Direction = "asc" | "desc" | null;
    const Demo = () => {
      const [direction, setDirection] = React.useState<Direction>("asc");
      const next: Record<NonNullable<Direction>, Direction> = { asc: "desc", desc: null };
      const cycle = () => setDirection((d) => (d == null ? "asc" : next[d]));
      return (
        <TableCard className="max-w-2xl">
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <button type="button" onClick={cycle} className="cursor-pointer">
                      <TableSortLabel direction={direction}>Title</TableSortLabel>
                    </button>
                  </TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Quarterly review</TableCell>
                  <TableCell>Jane Doe</TableCell>
                  <TableCell>
                    <Pill variant="green">Active</Pill>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Roadmap planning</TableCell>
                  <TableCell>John Doe</TableCell>
                  <TableCell>
                    <Pill variant="gold">Warning</Pill>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>
      );
    };
    return <Demo />;
  },
};

export const ComfortableRows: Story = {
  name: "Variant — comfortable (48px rows)",
  render: () => (
    <TableCard size="comfortable" className="max-w-3xl">
      <TableScrollArea>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contact</TableHead>
              <TableHead>User type</TableHead>
              <TableHead>Total spent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {["Ava Hart", "Noah Reed", "Mia Cole"].map((name) => (
              <TableRow key={name} interactive>
                <TableCell>
                  <TableCellGroup>
                    <Avatar size={32} fallback={name.slice(0, 1)} alt={name} />
                    <TableCellContent primary={name} secondary="@handle" />
                  </TableCellGroup>
                </TableCell>
                <TableCell>
                  <Pill variant="green">Subscriber</Pill>
                </TableCell>
                <TableCell>$0.00</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScrollArea>
    </TableCard>
  ),
};

export const LargeRows: Story = {
  name: "Variant — lg (56px rows)",
  render: function LargeRowsStory() {
    const [page, setPage] = React.useState(1);
    return (
      <TableCard size="lg" className="max-w-3xl">
        <TableScrollArea>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead intent="checkbox">
                  <Checkbox size="16" aria-label="Select all" />
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Media</TableHead>
                <TableHead>Label</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell intent="checkbox">
                  <Checkbox size="16" aria-label="Select row" />
                </TableCell>
                <TableCell>
                  <TableCellContent primary="Sample label" secondary="Created today" />
                </TableCell>
                <TableCell>
                  <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" align="center" />
                </TableCell>
                <TableCell>
                  <Badge variant="info">Badge</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableScrollArea>
        <TableCardPagination
          page={page}
          pageCount={5}
          onPageChange={setPage}
          pageSize={10}
          pageSizeOptions={[10, 25, 50]}
          onPageSizeChange={() => {}}
        />
      </TableCard>
    );
  },
};

export const CellVariants: Story = {
  name: "Cell variants",
  parameters: { design: { type: "figma", url: V2_FIGMA_URL } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-10">
      <div>
        <p className="typography-body-small-14px-semibold mb-3 text-content-primary">Header</p>
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead intent="sort">
                    <TableSortLabel direction="asc">Sortable</TableSortLabel>
                  </TableHead>
                </TableRow>
              </TableHeader>
            </Table>
          </TableScrollArea>
        </TableCard>
      </div>

      <div>
        <p className="typography-body-small-14px-semibold mb-3 text-content-primary">Body cells</p>
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead intent="leading">Variant</TableHead>
                  <TableHead>Example</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell intent="sideLabel">Checkbox</TableCell>
                  <TableCell>
                    <Checkbox size="16" aria-label="Row select" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Text</TableCell>
                  <TableCell>Cell</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Cell + info</TableCell>
                  <TableCell intent="stacked">
                    <TableCellContent primary="Cell" secondary="Secondary line" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Cell + info (legacy)</TableCell>
                  <TableCell intent="stacked">
                    <TableStackedText title="Cell" subtitle="Secondary line" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Chip</TableCell>
                  <TableCell cellVariant="chip">
                    <Chip>Chip</Chip>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Chip + chevron</TableCell>
                  <TableCell cellVariant="chip">
                    <TableCellGroup>
                      <Chip>Chip</Chip>
                      <ChevronDownIcon className="size-4 shrink-0" aria-hidden />
                    </TableCellGroup>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Pill</TableCell>
                  <TableCell>
                    <Pill variant="green">Active</Pill>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Badge</TableCell>
                  <TableCell>
                    <Badge variant="info">Badge</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Pill + progress</TableCell>
                  <TableCell cellVariant="pillProgress">
                    <TablePillProgressLayout>
                      <Badge variant="special">Sending</Badge>
                      <TableProgressTrack value={40} />
                    </TablePillProgressLayout>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Avatar</TableCell>
                  <TableCell>
                    <Avatar src={TABLE_MEDIA_SRC} alt="" fallback="U" size={24} />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Media</TableCell>
                  <TableCell>
                    <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Media blurred</TableCell>
                  <TableCell>
                    <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" blurred />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Icon</TableCell>
                  <TableCell>
                    <span
                      className="inline-flex size-5 rounded bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400"
                      aria-hidden
                    />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Share</TableCell>
                  <TableCell>
                    <ShareIcon className="size-4 text-content-primary" aria-hidden />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">More</TableCell>
                  <TableCell>
                    <TableCellGroup>
                      <MoreIcon className="size-4 text-content-primary" aria-hidden />
                      <MoreVerticalIcon className="size-4 text-content-primary" aria-hidden />
                    </TableCellGroup>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell intent="sideLabel">Button</TableCell>
                  <TableCell>
                    <Button variant="secondary" size="32">
                      Add
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableScrollArea>
        </TableCard>
      </div>
    </div>
  ),
};

export const AllStatesV2: Story = {
  name: "All states (v2)",
  render: function AllStatesV2Story() {
    const [page, setPage] = React.useState(2);
    return (
      <div className="flex max-w-5xl flex-col gap-2">
        <TableToolbar
          search={
            <span className="typography-description-12px-regular text-content-primary">
              2 selected
            </span>
          }
        >
          <TableToolbarAction icon={<UsersIcon />}>Assign</TableToolbarAction>
          <TableToolbarAction icon={<TrashBinIcon />} className="text-error-content">
            Delete
          </TableToolbarAction>
        </TableToolbar>
        <TableCard>
          <TableScrollArea>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead intent="checkbox">
                    <Checkbox size="16" aria-label="Select all rows" />
                  </TableHead>
                  <TableHead>
                    <TableSortLabel direction="asc">Product</TableSortLabel>
                  </TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Thumbnail</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                  <TableHead intent="checkbox">
                    <span className="sr-only">More</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { status: "Active" as const, variant: "green" as const, progress: 80 },
                  { status: "Warning" as const, variant: "gold" as const, progress: 40 },
                  { status: "Inactive" as const, variant: "red" as const, progress: 10 },
                ].map((row, idx) => (
                  <TableRow key={row.status}>
                    <TableCell intent="checkbox">
                      <Checkbox size="16" aria-label={`Select ${row.status}`} />
                    </TableCell>
                    <TableCell nowrap>
                      <TableCellContent primary="Product Name" secondary="SKU-00321" />
                    </TableCell>
                    <TableCell nowrap>
                      <TableCellGroup>
                        <Avatar src={TABLE_MEDIA_SRC} alt="" fallback={`U${idx}`} size={24} />
                        <span>@jane_doe</span>
                      </TableCellGroup>
                    </TableCell>
                    <TableCell>
                      <TableCellGroup>
                        <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" />
                        <ChevronDownIcon
                          className="size-4 shrink-0 text-content-primary"
                          aria-hidden
                        />
                      </TableCellGroup>
                    </TableCell>
                    <TableCell nowrap>16 May, 01:15 AM</TableCell>
                    <TableCell>
                      <Pill variant={row.variant}>{row.status}</Pill>
                    </TableCell>
                    <TableCell cellVariant="pillProgress">
                      <TablePillProgressLayout>
                        <Badge variant="special">{row.progress}%</Badge>
                        <TableProgressTrack value={row.progress} />
                      </TablePillProgressLayout>
                    </TableCell>
                    <TableCell>
                      <Button variant="secondary" size="24">
                        Copy
                      </Button>
                    </TableCell>
                    <TableCell intent="checkbox">
                      <IconButton
                        variant="tertiary"
                        size="24"
                        icon={<MoreVerticalIcon />}
                        aria-label="Row actions"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableScrollArea>
          <TableCardPagination
            page={page}
            pageCount={5}
            onPageChange={setPage}
            pageSize={10}
            pageSizeOptions={[10, 25, 50]}
            onPageSizeChange={() => {}}
          />
        </TableCard>
      </div>
    );
  },
};

/** Media in a cell sits centred in its row: 40px media in a TableMediaTile or thumbnail (the row grows to 56px), and a bare avatar small enough for a 40px row. */
export const MediaVerticalCentering: Story = {
  render: () => (
    <TableCard>
      <TableScrollArea>
        <Table>
          <TableBody>
            <TableRow data-media-row="">
              <TableCell>
                <TableMediaTile fill>
                  <Avatar size={40} src={TABLE_MEDIA_SRC} alt="" />
                </TableMediaTile>
              </TableCell>
              <TableCell>Photo avatar</TableCell>
            </TableRow>
            <TableRow data-media-row="">
              <TableCell>
                <TableMediaTile fill>
                  <div className="bg-surface-secondary" />
                </TableMediaTile>
              </TableCell>
              <TableCell>Placeholder</TableCell>
            </TableRow>
            <TableRow data-media-row="">
              <TableCell>
                <TableMediaTile fill>
                  <Avatar size={40} fallback="SF" />
                </TableMediaTile>
              </TableCell>
              <TableCell>Initials avatar</TableCell>
            </TableRow>
            <TableRow data-media-row="">
              <TableCell>
                <TableMediaThumbnail src={TABLE_MEDIA_SRC} alt="" />
              </TableCell>
              <TableCell>Thumbnail</TableCell>
            </TableRow>
            <TableRow data-media-row="">
              <TableCell>
                <Avatar size={24} src={TABLE_MEDIA_SRC} alt="" />
              </TableCell>
              <TableCell>Bare 24px avatar</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableScrollArea>
    </TableCard>
  ),
  play: async ({ canvasElement }) => {
    const gaps = [...canvasElement.querySelectorAll("[data-media-row]")].map((row) => {
      const cell = row.querySelector("td") as HTMLElement;
      const media = cell.firstElementChild as HTMLElement;
      const cellBox = cell.getBoundingClientRect();
      const mediaBox = media.getBoundingClientRect();
      const border = Number.parseFloat(getComputedStyle(cell).borderBottomWidth);
      return Math.abs(mediaBox.top - cellBox.top - (cellBox.bottom - border - mediaBox.bottom));
    });
    for (const gap of gaps) {
      await expect(gap).toBeLessThanOrEqual(0.5);
    }
  },
};

export const ToolbarActionStates: Story = {
  name: "Toolbar action states",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=23396-528",
    },
  },
  render: () => (
    <div className="flex max-w-xl flex-col gap-2">
      <TableToolbar search={<span className="typography-description-12px-regular">Search</span>}>
        <TableToolbarAction>Default</TableToolbarAction>
        <TableToolbarAction active icon={<AISettingsIcon />}>
          Active
        </TableToolbarAction>
        <TableToolbarAction data-state="open" icon={<ChevronDownIcon />}>
          Open
        </TableToolbarAction>
        <TableToolbarAction disabled>Disabled</TableToolbarAction>
      </TableToolbar>
    </div>
  ),
};
