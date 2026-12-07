import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { NON_VISUAL_STORY_PARAMETERS } from "../../storybook";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { ChevronRightIcon } from "../Icons/ChevronRightIcon";
import { EditIcon } from "../Icons/EditIcon";
import { MoreIcon } from "../Icons/MoreIcon";
import { PlusIcon } from "../Icons/PlusIcon";
import { SearchIcon } from "../Icons/SearchIcon";
import { StarIcon } from "../Icons/StarIcon";
import { TranscationArrowIcon } from "../Icons/TranscationArrowIcon";
import { TrashBinIcon } from "../Icons/TrashBinIcon";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuHeader,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuReorderGroup,
  DropdownMenuReorderItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenuContent,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16804-78529",
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

const openMenu: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const buttons = canvas.getAllByRole("button");
  await userEvent.click(buttons[0] as HTMLElement);
};

export const Default: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Option 1</DropdownMenuItem>
        <DropdownMenuItem>Option 2</DropdownMenuItem>
        <DropdownMenuItem>Option 3</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithIcons: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem leadingIcon={<EditIcon />}>Edit</DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<StarIcon />}>Favourite</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/**
 * `trailingAction` draws a small action at the row's end. The whole row performs
 * it, so the button is a visual: a 24px `Button` rendered `asChild` as a span, whose
 * label joins the row's accessible name ("Earnings Report Download").
 */
export const WithTrailingAction: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem
          leadingIcon={<EditIcon />}
          trailingAction={
            <Button asChild size="24" variant="primary">
              <span>Download</span>
            </Button>
          }
        >
          Earnings Report
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithGroupsAndLabels: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel position="top">Actions</DropdownMenuLabel>
          <DropdownMenuItem leadingIcon={<EditIcon />}>Edit</DropdownMenuItem>
          <DropdownMenuItem leadingIcon={<StarIcon />}>Favourite</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Danger zone</DropdownMenuLabel>
          <DropdownMenuItem destructive leadingIcon={<TrashBinIcon />}>
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithSeparator: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive leadingIcon={<TrashBinIcon />}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/**
 * The sheet variant renders the separator as a native `<hr>`. It and the
 * header divider each draw a single line, in the light and dark themes.
 */
export const SheetWithSeparator: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      return (
        <DropdownMenu variant="sheet" open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button>Open Sheet</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuHeader title="Folders" onClose={() => setOpen(false)} />
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive leadingIcon={<TrashBinIcon />}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const AsChildLink: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild>
          <a href="#settings">Settings</a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <a href="#profile">Profile</a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithHeader: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button>Sort by</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72">
            <DropdownMenuHeader title="Sort by" onClose={() => setOpen(false)} />
            <DropdownMenuItem>Newest first</DropdownMenuItem>
            <DropdownMenuItem>Oldest first</DropdownMenuItem>
            <DropdownMenuItem>Most popular</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const WithSearchHeader: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      const [query, setQuery] = React.useState("");
      const items = ["Alice", "Bob", "Charlie", "Diana", "Edward", "Fiona"];
      const filtered = items.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
      return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button>Pick a person</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80">
            <DropdownMenuHeader
              type="search"
              searchProps={{
                value: query,
                onChange: setQuery,
                placeholder: "Search people\u2026",
              }}
              onClose={() => setOpen(false)}
            />
            {filtered.length === 0 ? (
              <DropdownMenuLabel position="top">No results</DropdownMenuLabel>
            ) : (
              filtered.map((name) => (
                <DropdownMenuItem key={name} onSelect={(event) => event.preventDefault()}>
                  {name}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const CreatorMultiSelect: Story = {
  name: "Creator multi-select (search + avatars)",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/23x2vofTPkLpbcJyRdDa55/Creator---Management%E2%80%A8--Teams?node-id=7393-62008",
    },
  },
  play: openMenu,
  render: () => {
    const Demo = () => {
      // Starts closed so `play` can open it: a modal Radix menu aria-hides the
      // rest of the canvas, which would leave the trigger unqueryable.
      const [open, setOpen] = React.useState(false);
      const [query, setQuery] = React.useState("");
      const [selected, setSelected] = React.useState(
        new Set(["@sofiabloom", "@aria.lane", "@novaknight", "@miarivers", "@lunavale"]),
      );
      const creators = ["@sofiabloom", "@aria.lane", "@novaknight", "@miarivers", "@lunavale"];
      const filtered = creators.filter((handle) =>
        handle.toLowerCase().includes(query.toLowerCase()),
      );
      const toggle = (handle: string) =>
        setSelected((prev) => {
          const next = new Set(prev);
          if (next.has(handle)) {
            next.delete(handle);
          } else {
            next.add(handle);
          }
          return next;
        });
      return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">All Creators</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72">
            <DropdownMenuHeader
              type="search"
              showClose={false}
              searchProps={{
                value: query,
                onChange: setQuery,
                placeholder: "Search\u2026",
              }}
            />
            {filtered.length === 0 ? (
              <DropdownMenuLabel position="top">No results</DropdownMenuLabel>
            ) : (
              filtered.map((handle) => (
                <DropdownMenuCheckboxItem
                  key={handle}
                  checked={selected.has(handle)}
                  onCheckedChange={() => toggle(handle)}
                  onSelect={(event) => event.preventDefault()}
                  avatar={<Avatar size={32} fallback={handle.slice(1, 3).toUpperCase()} />}
                >
                  {handle}
                </DropdownMenuCheckboxItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const WithRadioGroup: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [sort, setSort] = React.useState("newest");
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Sort: {sort}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72">
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="newest" helper="Most recent first">
                Newest
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="oldest" helper="Oldest first">
                Oldest
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="popular" helper="By engagement">
                Most popular
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="locked" disabled helper="Requires Pro plan">
                Custom order
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const SizeMatrix: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-72">
        <DropdownMenuLabel position="top">Size 40</DropdownMenuLabel>
        <DropdownMenuItem size="40">Default</DropdownMenuItem>
        <DropdownMenuItem size="40" selected>
          Selected
        </DropdownMenuItem>
        <DropdownMenuItem size="40" disabled>
          Disabled
        </DropdownMenuItem>
        <DropdownMenuItem size="40" destructive>
          Error
        </DropdownMenuItem>
        <DropdownMenuLabel>Size 32</DropdownMenuLabel>
        <DropdownMenuItem size="32">Default</DropdownMenuItem>
        <DropdownMenuItem size="32" selected>
          Selected
        </DropdownMenuItem>
        <DropdownMenuItem size="32" disabled>
          Disabled
        </DropdownMenuItem>
        <DropdownMenuItem size="32" destructive>
          Error
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const FeatureItems: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80">
        <DropdownMenuItem
          avatar={<Avatar size={24} fallback="JD" />}
          trailingIcon={<ChevronRightIcon />}
        >
          Jane Doe
        </DropdownMenuItem>
        <DropdownMenuItem
          avatar={<Avatar size={24} fallback="AS" />}
          description="Product designer"
          count="12"
        >
          Alex Smith
        </DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<StarIcon />} count="99+">
          Favourites
        </DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<EditIcon />} description="Update your details">
          Edit profile
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const FeatureItemStates: Story = {
  play: openMenu,
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80">
        <DropdownMenuLabel position="top">Size 40</DropdownMenuLabel>
        <DropdownMenuItem avatar={<Avatar size={24} fallback="JD" />} count="3">
          Default
        </DropdownMenuItem>
        <DropdownMenuItem avatar={<Avatar size={24} fallback="JD" />} count="3" selected>
          Selected
        </DropdownMenuItem>
        <DropdownMenuItem avatar={<Avatar size={24} fallback="JD" />} count="3" disabled>
          Disabled
        </DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<TrashBinIcon />} count="3" destructive>
          Error
        </DropdownMenuItem>
        <DropdownMenuLabel>Size 32</DropdownMenuLabel>
        <DropdownMenuItem size="32" avatar={<Avatar size={24} fallback="JD" />} count="3">
          Default
        </DropdownMenuItem>
        <DropdownMenuItem size="32" leadingIcon={<StarIcon />} count="3" selected>
          Selected
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

type VaultFolder = { id: string; name: string; count: number };

const VAULT_FOLDERS: VaultFolder[] = [
  { id: "f-ai", name: "AI Images", count: 24 },
  { id: "f-clean", name: "Clean Photos", count: 132 },
  { id: "f-wall", name: "Wallposts", count: 18 },
  { id: "f-convo", name: "Convo Starters", count: 7 },
  { id: "f-ptv", name: "PTVs", count: 41 },
  { id: "f-crop", name: "Crop Tee Set \u{1F339}", count: 12 },
];

// `values` are ids, so `label` carries the visible name for announcements and
// the `onReorder` detail carries the move for a move-to-position API.
function reorderFolders(folders: VaultFolder[], orderedIds: string[]): VaultFolder[] {
  return orderedIds.flatMap((id) => folders.filter((folder) => folder.id === id));
}

export const Reorderable: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/LB9q4XzCNlbOaeW3xN6tQo/Creator---Content---Creation?node-id=4841-35891",
    },
  },
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      const [folders, setFolders] = React.useState(VAULT_FOLDERS);
      const [lastMove, setLastMove] = React.useState<string | null>(null);
      return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button>{lastMove ?? "Reorder folders"}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-60">
            <DropdownMenuHeader
              title="All Folders"
              showClose={false}
              actions={
                <Button size="32" onClick={() => setOpen(false)}>
                  Done
                </Button>
              }
            />
            <DropdownMenuReorderGroup
              values={folders.map((folder) => folder.id)}
              onReorder={(orderedIds, { label, from, to }) => {
                setFolders((previous) => reorderFolders(previous, orderedIds));
                setLastMove(`${label}: ${from + 1} \u2192 ${to + 1}`);
              }}
              aria-label="Reorder folders"
            >
              {folders.map((folder) => (
                <DropdownMenuReorderItem
                  key={folder.id}
                  value={folder.id}
                  label={folder.name}
                  dragHandleLabel={`Reorder ${folder.name}`}
                  trailing={
                    <span className="typography-description-12px-regular text-content-tertiary">
                      {folder.count}
                    </span>
                  }
                >
                  {folder.name}
                </DropdownMenuReorderItem>
              ))}
            </DropdownMenuReorderGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const ReorderableScrolling: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      const [items, setItems] = React.useState(
        Array.from({ length: 15 }, (_, index) => `Folder ${index + 1}`),
      );
      return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button>Reorder long list</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="max-h-80 w-60">
            <DropdownMenuHeader
              title="Folders"
              showClose={false}
              actions={
                <Button size="32" onClick={() => setOpen(false)}>
                  Done
                </Button>
              }
            />
            <DropdownMenuReorderGroup
              values={items}
              onReorder={setItems}
              aria-label="Reorder folders"
            >
              {items.map((item) => (
                <DropdownMenuReorderItem
                  key={item}
                  value={item}
                  dragHandleLabel={`Reorder ${item}`}
                >
                  {item}
                </DropdownMenuReorderItem>
              ))}
            </DropdownMenuReorderGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const VaultFolders: Story = {
  name: "Vault folders (actions + reorganise)",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=16804-84593",
    },
  },
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      const [mode, setMode] = React.useState<"browse" | "search" | "reorganise">("browse");
      const [query, setQuery] = React.useState("");
      const [folders, setFolders] = React.useState(VAULT_FOLDERS);
      const [actionsFor, setActionsFor] = React.useState<string | null>(null);
      const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);
        if (!nextOpen) {
          setMode("browse");
          setQuery("");
          setActionsFor(null);
        }
      };
      const addFolder = () => {
        setFolders((previous) => {
          const name = `New folder ${previous.length + 1}`;
          return [...previous, { id: `f-new-${previous.length + 1}`, name, count: 0 }];
        });
      };
      const removeFolder = (id: string) => {
        setFolders((previous) => previous.filter((folder) => folder.id !== id));
      };
      const visibleFolders =
        mode === "search"
          ? folders.filter((folder) => folder.name.toLowerCase().includes(query.toLowerCase()))
          : folders;
      const rowClassName = "min-h-10 py-2";
      const count = (value: number) => (
        <span className="typography-description-12px-regular text-content-tertiary">{value}</span>
      );
      return (
        <DropdownMenu open={open} onOpenChange={handleOpenChange} modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">All Folders</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-60"
            onInteractOutside={(event) => {
              if (actionsFor !== null) event.preventDefault();
            }}
          >
            {mode === "reorganise" ? (
              <>
                <DropdownMenuHeader
                  title="All Folders"
                  showClose={false}
                  actions={
                    <Button size="32" onClick={() => setMode("browse")}>
                      Done
                    </Button>
                  }
                />
                <DropdownMenuReorderGroup
                  values={folders.map((folder) => folder.id)}
                  onReorder={(orderedIds) =>
                    setFolders((previous) => reorderFolders(previous, orderedIds))
                  }
                  aria-label="Reorder folders"
                >
                  {folders.map((folder) => (
                    <DropdownMenuReorderItem
                      key={folder.id}
                      value={folder.id}
                      label={folder.name}
                      dragHandleLabel={`Reorder ${folder.name}`}
                      trailing={count(folder.count)}
                    >
                      {folder.name}
                    </DropdownMenuReorderItem>
                  ))}
                </DropdownMenuReorderGroup>
              </>
            ) : (
              <>
                {mode === "search" ? (
                  // The back button returns to the titled header without
                  // closing the menu; Escape still closes it as usual.
                  <DropdownMenuHeader
                    type="search"
                    showClose={false}
                    onBack={() => {
                      setMode("browse");
                      setQuery("");
                    }}
                    backLabel="Stop searching"
                    searchProps={{
                      value: query,
                      onChange: setQuery,
                      placeholder: "Search folders\u2026",
                      autoFocus: true,
                    }}
                  />
                ) : (
                  <DropdownMenuHeader
                    title="All Folders"
                    showClose={false}
                    actions={
                      <>
                        <IconButton
                          variant="tertiary"
                          size="32"
                          icon={<SearchIcon />}
                          aria-label="Search folders"
                          onClick={() => setMode("search")}
                        />
                        <IconButton
                          variant="tertiary"
                          size="32"
                          icon={<PlusIcon />}
                          aria-label="New folder"
                          onClick={addFolder}
                        />
                      </>
                    }
                  />
                )}
                {visibleFolders.length === 0 && (
                  <DropdownMenuLabel position="top">No folders match</DropdownMenuLabel>
                )}
                {visibleFolders.map((folder) => (
                  <DropdownMenuItem
                    key={folder.id}
                    size="32"
                    className={rowClassName}
                    count={String(folder.count)}
                    onSelect={(event) => {
                      if (actionsFor !== null) event.preventDefault();
                    }}
                    trailingIcon={
                      <DropdownMenu
                        open={actionsFor === folder.id}
                        onOpenChange={(nextOpen) => setActionsFor(nextOpen ? folder.id : null)}
                      >
                        <DropdownMenuTrigger asChild>
                          <IconButton
                            variant="tertiary"
                            size="24"
                            icon={<MoreIcon />}
                            aria-label={`${folder.name} actions`}
                            className="data-[state=open]:bg-buttons-tertiary-hover"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => event.stopPropagation()}
                          />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          side="right"
                          align="start"
                          sideOffset={12}
                          // Reorganise/Delete unmount this menu's trigger, so
                          // Radix must not try to hand focus back to it; the
                          // reorder group then claims focus for its handles.
                          onCloseAutoFocus={(event) => {
                            if (actionsFor === null) event.preventDefault();
                          }}
                        >
                          <DropdownMenuItem
                            size="32"
                            className={rowClassName}
                            leadingIcon={<EditIcon className="size-4" />}
                          >
                            Rename
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            size="32"
                            className={rowClassName}
                            leadingIcon={<TranscationArrowIcon className="size-4" />}
                            onSelect={() => {
                              setActionsFor(null);
                              setMode("reorganise");
                            }}
                          >
                            Reorganise
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            size="32"
                            className={rowClassName}
                            destructive
                            leadingIcon={<TrashBinIcon className="size-4" />}
                            onSelect={() => {
                              setActionsFor(null);
                              removeFolder(folder.id);
                            }}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    }
                  >
                    {folder.name}
                  </DropdownMenuItem>
                ))}
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

export const AllStatesV2: Story = {
  play: openMenu,
  render: () => {
    const Demo = () => {
      const [selectedRadio, setSelectedRadio] = React.useState("two");
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Open Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80">
            <DropdownMenuHeader title="Account" />
            <DropdownMenuItem leadingIcon={<EditIcon />}>Edit profile</DropdownMenuItem>
            <DropdownMenuItem leadingIcon={<StarIcon />} selected>
              Favourited
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Pending review</DropdownMenuItem>
            <DropdownMenuLabel>Preferences</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={selectedRadio} onValueChange={setSelectedRadio}>
              <DropdownMenuRadioItem value="one" helper="Show me less">
                Quiet mode
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="two" helper="Default">
                Balanced
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="three" helper="Show me everything">
                All updates
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive leadingIcon={<TrashBinIcon />}>
              Delete account
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

const resolveColor = (cssVar: string) => {
  const probe = document.createElement("span");
  probe.style.color = `var(${cssVar})`;
  document.body.appendChild(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
};

export const SelectedRowsV2Palette: Story = {
  name: "Selected rows (v2 palette)",
  globals: { palette: "v2" },
  play: async (context) => {
    await openMenu(context);
    const menu = within(document.body);
    const fill = resolveColor("--color-menu-item-selected");
    const hoverFill = resolveColor("--color-menu-item-selected-hover");
    const text = resolveColor("--color-content-primary");
    await expect(hoverFill).not.toBe(fill);
    const rows = [
      menu.getByRole("menuitem", { name: /Favourites/ }),
      menu.getByRole("menuitem", { name: /Jane Doe/ }),
      menu.getByRole("menuitemradio", { name: /Newest/ }),
      menu.getByRole("menuitemcheckbox", { name: /Photos/ }),
    ];
    for (const row of rows) {
      await expect(getComputedStyle(row).backgroundColor).toBe(fill);
      await userEvent.hover(row);
      await waitFor(() => expect(row).toHaveAttribute("data-highlighted"));
      await expect(getComputedStyle(row).backgroundColor).toBe(hoverFill);
      await expect(getComputedStyle(row).color).toBe(text);
    }
    for (const name of [/Favourites/, /Jane Doe/]) {
      const check = menu.getByRole("menuitem", { name }).lastElementChild as HTMLElement;
      await expect(check).toHaveAttribute("aria-hidden", "true");
      await expect(getComputedStyle(check).display).toBe("flex");
    }
  },
  render: () => {
    const Demo = () => {
      const [sort, setSort] = React.useState("newest");
      const [checked, setChecked] = React.useState(new Set(["photos"]));
      const toggle = (value: string) =>
        setChecked((prev) => {
          const next = new Set(prev);
          if (next.has(value)) next.delete(value);
          else next.add(value);
          return next;
        });
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Open Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80">
            <DropdownMenuItem leadingIcon={<EditIcon />}>Edit profile</DropdownMenuItem>
            <DropdownMenuItem leadingIcon={<StarIcon />} count="3" selected>
              Favourites
            </DropdownMenuItem>
            <DropdownMenuItem
              avatar={<Avatar size={24} fallback="JD" />}
              description="Product designer"
              count="12"
              selected
            >
              Jane Doe
            </DropdownMenuItem>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="newest" helper="Most recent first">
                Newest
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="oldest">Oldest</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuLabel>Show</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={checked.has("photos")}
              onCheckedChange={() => toggle("photos")}
              helper="Images and albums"
            >
              Photos
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={checked.has("videos")}
              onCheckedChange={() => toggle("videos")}
            >
              Videos
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    };
    return <Demo />;
  },
};

/**
 * In v2 dark, a selected row's secondary lines (helper, description) stay in
 * `Content/Secondary` on the soft fill, resting and highlighted alike.
 */
export const SelectedRowsSecondaryV2Dark: Story = {
  name: "Selected rows secondary text (v2 dark)",
  globals: { palette: "v2", theme: "dark" },
  parameters: NON_VISUAL_STORY_PARAMETERS,
  render: SelectedRowsV2Palette.render,
  play: async (context) => {
    await openMenu(context);
    const menu = within(document.body);
    const resting = resolveColor("--color-content-secondary");
    const highlighted = resolveColor("--color-menu-item-selected-hover-secondary");
    const rows = [
      { row: menu.getByRole("menuitem", { name: /Jane Doe/ }), text: "Product designer" },
      { row: menu.getByRole("menuitemradio", { name: /Newest/ }), text: "Most recent first" },
      { row: menu.getByRole("menuitemcheckbox", { name: /Photos/ }), text: "Images and albums" },
    ];
    for (const { row, text } of rows) {
      const line = within(row).getByText(text);
      await expect(getComputedStyle(line).color).toBe(resting);
      await userEvent.hover(row);
      await waitFor(() => expect(row).toHaveAttribute("data-highlighted"));
      await expect(getComputedStyle(line).color).toBe(highlighted);
    }
  },
};

export const DisabledRowsV2Palette: Story = {
  name: "Disabled rows (v2 palette)",
  globals: { palette: "v2" },
  play: async (context) => {
    await openMenu(context);
    const menu = within(document.body);
    const disabledText = resolveColor("--color-content-disabled");
    const rows = [
      menu.getByRole("menuitem", { name: /Pending review/ }),
      menu.getByRole("menuitem", { name: /Archived/ }),
      menu.getByRole("menuitem", { name: /Jane Doe/ }),
      menu.getByRole("menuitemradio", { name: /Locked/ }),
      menu.getByRole("menuitemcheckbox", { name: /Photos/ }),
      menu.getByRole("menuitemcheckbox", { name: /Videos/ }),
    ];
    for (const row of rows) {
      await expect(row).toHaveAttribute("data-disabled");
      await expect(getComputedStyle(row).backgroundColor).toBe("rgba(0, 0, 0, 0)");
      await expect(getComputedStyle(row).color).toBe(disabledText);
    }
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80">
        <DropdownMenuItem leadingIcon={<EditIcon />} disabled>
          Pending review
        </DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<StarIcon />} count="3" selected disabled>
          Archived
        </DropdownMenuItem>
        <DropdownMenuItem
          avatar={<Avatar size={24} fallback="JD" />}
          description="Product designer"
          selected
          disabled
        >
          Jane Doe
        </DropdownMenuItem>
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value="locked">
          <DropdownMenuRadioItem value="locked" helper="Set by your agency" disabled>
            Locked
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuLabel>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked disabled helper="Images and albums">
          Photos
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={false} disabled>
          Videos
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const TwoLineRowsInShortMenu: Story = {
  name: "Two-line rows in a short menu",
  play: async (context) => {
    await openMenu(context);
    const menu = within(document.body);
    const rows: [HTMLElement, string][] = [
      [menu.getByRole("menuitem", { name: /Jane Doe/ }), "Product designer"],
      [menu.getByRole("menuitem", { name: /Edit profile/ }), "Update your details"],
      [menu.getByRole("menuitemradio", { name: /Newest/ }), "Most recent first"],
      [menu.getByRole("menuitemcheckbox", { name: /Photos/ }), "Images and albums"],
    ];
    for (const [row, secondLine] of rows) {
      const rowBox = row.getBoundingClientRect();
      const lineBox = within(row).getByText(secondLine).getBoundingClientRect();
      const titleBox = (
        row.querySelector(".typography-body-small-14px-semibold") as HTMLElement
      ).getBoundingClientRect();
      await expect(lineBox.bottom).toBeLessThanOrEqual(rowBox.bottom - 4);
      await expect(titleBox.top).toBeGreaterThanOrEqual(rowBox.top + 4);
    }
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" style={{ maxHeight: 200 }}>
        <DropdownMenuItem
          avatar={<Avatar size={24} fallback="JD" />}
          description="Product designer"
          selected
        >
          Jane Doe
        </DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<EditIcon />} description="Update your details">
          Edit profile
        </DropdownMenuItem>
        <DropdownMenuRadioGroup value="newest">
          <DropdownMenuRadioItem value="newest" helper="Most recent first">
            Newest
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuCheckboxItem checked helper="Images and albums">
          Photos
        </DropdownMenuCheckboxItem>
        <DropdownMenuItem>Favourites</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
