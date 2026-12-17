import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { themeModes } from "../../../.storybook/chromaticModes";
import { cn } from "../../utils/cn";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { Chip } from "../Chip/Chip";
import { IconButton } from "../IconButton/IconButton";
import { AIIcon } from "../Icons/AIIcon";
import { ArrowRightIcon } from "../Icons/ArrowRightIcon";
import { CheckIcon } from "../Icons/CheckIcon";
import { CloseIcon } from "../Icons/CloseIcon";
import { LockerIcon } from "../Icons/LockerIcon";
import { Pill } from "../Pill/Pill";
import { SearchField } from "../SearchField/SearchField";
import { TextArea } from "../TextArea/TextArea";
import { TextField } from "../TextField/TextField";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

const V2_FIGMA_URL =
  "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=17004-106869&p=f&m=dev";

const meta = {
  title: "Components/Dialog",
  component: DialogContent,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: V2_FIGMA_URL,
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof DialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

const openDialog: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole("button", { name: /open dialog/i }));
};

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Text</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Type something…" fullWidth />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithHeaderDescription: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign creator</DialogTitle>
          <DialogDescription>Choose a creator to assign to this account.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Assign</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const AllStatesV2: Story = {
  name: "All states (v2)",
  parameters: { design: { type: "figma", url: V2_FIGMA_URL } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-4">
      <div>
        <p className="typography-body-default-16px-semibold mb-2 text-content-primary">
          Modal states
        </p>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Desktop with CTAs</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Title goes here</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  Dialog content can hold text, forms, lists, or any custom component.
                </DialogDescription>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">CTA</Button>
                </DialogClose>
                <Button>CTA</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">No CTAs</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Title goes here</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  Use this pattern when the body contains its own self-contained action flow.
                </DialogDescription>
              </DialogBody>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Destructive</Button>
            </DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>Remove member?</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  This will remove the selected member from your team.
                </DialogDescription>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">Cancel</Button>
                </DialogClose>
                <Button variant="destructive">Remove</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Upsell</Button>
            </DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>Upgrade plan</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  Unlock additional team seats and advanced controls.
                </DialogDescription>
              </DialogBody>
              <DialogFooter>
                <Button variant="brand">Upgrade</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Search header</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="sr-only">Search dialog</DialogTitle>
                <SearchField size="32" placeholder="Search..." fullWidth />
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  Search-specific headers can compose the existing SearchField component.
                </DialogDescription>
              </DialogBody>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div>
        <p className="typography-body-default-16px-semibold mb-2 text-content-primary">
          Sheet states
        </p>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Mobile sheet</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Title goes here</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  On mobile viewports, Dialog uses the v2 sheet treatment with a pull handle.
                </DialogDescription>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">CTA</Button>
                </DialogClose>
                <Button>CTA</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">No pull handle</Button>
            </DialogTrigger>
            <DialogContent showMobileHandle={false}>
              <DialogHeader>
                <DialogTitle>Title goes here</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>
                  The mobile handle can be hidden for highly custom shell treatments.
                </DialogDescription>
              </DialogBody>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  ),
};

/** `accent="ai"` draws the v2 Create Post card: Surface Primary with a stroke turning from grey to brand green. */
export const AIAccent: Story = {
  name: "AI Accent",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent accent="ai">
        <DialogHeader>
          <DialogTitle>New Post</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Write a caption..." aria-label="Caption" fullWidth />
        </DialogBody>
        <DialogFooter>
          <Button>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithTrigger: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Dialog body text goes here. Describe the content or provide information to the user.
          </DialogDescription>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const SimpleDefault: Story = {
  name: "Simple Default",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader showClose={false}>
          <DialogTitle>Your funds are on the way!</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p className="typography-body-default-16px-regular text-content-secondary">Remember:</p>
          <ul className="mt-3 space-y-2">
            <li className="typography-body-default-16px-regular flex items-start gap-2 text-content-secondary">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-content-primary" />
              <span>
                It could take up to{" "}
                <strong className="text-content-primary">10 working days</strong>
              </span>
            </li>
            <li className="typography-body-default-16px-regular flex items-start gap-2 text-content-secondary">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-content-primary" />
              <span>Your provider could charge you a fee</span>
            </li>
          </ul>
        </DialogBody>
        <DialogFooter>
          <Button>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithBackButton: Story = {
  name: "With Back Button",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader onBack={() => {}}>
          <DialogTitle>Text</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Type something…" fullWidth />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

/** `actions` on `DialogHeader` sit before the close button, for an action that belongs to the whole dialog. */
export const WithHeaderActions: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader
          actions={
            <Button variant="ai" size="32" leftIcon={<AIIcon size={16} />}>
              Schedule with Agent
            </Button>
          }
        >
          <DialogTitle>New Post</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Write a caption..." aria-label="Caption" fullWidth />
        </DialogBody>
        <DialogFooter>
          <Button>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

/** Header actions on a 375px screen: the title wraps beside them, and they stay on its first line. */
export const WithHeaderActionsMobile: Story = {
  name: "With Header Actions (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader
          actions={
            <Button variant="ai" size="32" leftIcon={<AIIcon size={16} />}>
              Agent
            </Button>
          }
        >
          <DialogTitle>Create a new post for your subscribers</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Write a caption..." aria-label="Caption" fullWidth />
        </DialogBody>
        <DialogFooter>
          <Button>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

/** An illustration-led dialog: the graphic sits above a centred title and description. */
export const WithGraphic: Story = {
  name: "With Graphic",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader
          onBack={() => {}}
          graphic={
            <span className="flex size-20 items-center justify-center rounded-lg bg-buttons-secondary-default">
              <LockerIcon size={32} aria-hidden="true" />
            </span>
          }
        >
          <DialogTitle>Add a passkey</DialogTitle>
          <DialogDescription>
            Your device will ask for your face, fingerprint or screen lock.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="typography-body-default-16px-regular text-center text-content-secondary">
            Saved to MacBook Pro · Chrome.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Not now</Button>
          </DialogClose>
          <Button>Create passkey</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const ExtraSmall: Story = {
  name: "Extra Small",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="xs">
        <DialogHeader
          graphic={
            <span className="flex size-20 items-center justify-center rounded-lg bg-buttons-secondary-default">
              <LockerIcon size={32} aria-hidden="true" />
            </span>
          }
        >
          <DialogTitle>Hide this post?</DialogTitle>
          <DialogDescription>Only you will see it on your profile.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="typography-body-default-16px-regular text-center text-content-secondary">
            You can unhide it at any time.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Hide post</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async (context) => {
    await openDialog(context);
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog.getBoundingClientRect().width).toBe(343));
  },
};

export const Confirmation: Story = {
  name: "Confirmation (Destructive)",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex items-center gap-3">
            <div className="size-10 shrink-0 rounded-full bg-neutral-alphas-100" />
            <p className="typography-body-default-16px-regular text-content-secondary">
              This media will be permanently deleted.
            </p>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">No, cancel</Button>
          </DialogClose>
          <Button variant="destructive">Yes, delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const Referrals: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader showClose={false}>
          <DialogTitle>Referrals</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p className="typography-header-heading-xs text-content-primary">
            increase your earnings with referrals
          </p>
          <ul className="mt-4 space-y-2">
            <li className="typography-body-default-16px-regular flex items-start gap-2 text-content-secondary">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-content-primary" />
              You get 5% earnings of every creator you refer
            </li>
            <li className="typography-body-default-16px-regular flex items-start gap-2 text-content-secondary">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-content-primary" />
              They get 90% for the first 7 days
            </li>
          </ul>
          <p className="typography-description-12px-regular mt-4 text-content-tertiary">
            Simply copy the link, and share it with a future creator. They enter the code during
            sign up and that&apos;s it.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button>Copy referral link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithDescription: Story = {
  name: "With Description",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Account Health</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p className="typography-header-heading-sm text-content-primary">What are warnings?</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li className="typography-body-default-16px-regular text-content-secondary">
              A warning means an incident on your account broke our guidelines. This may involve one
              or several uploads.
            </li>
            <li className="typography-body-default-16px-regular text-content-secondary">
              Warnings can add up. Severe or repeated cases may lead to a ban.
            </li>
          </ul>
          <p className="typography-body-default-16px-regular mt-3 text-content-secondary">
            Need clarity?{" "}
            <a
              href="https://example.com/support"
              className="typography-links-link-lg text-content-primary underline"
            >
              Contact Support.
            </a>
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const LargeDialog: Story = {
  name: "Large (600px)",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Team Roles</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>Assign roles to team members to manage access.</DialogDescription>
          <div className="mt-4 space-y-3">
            {["Owner", "Team Manager", "Chatter"].map((role) => (
              <div
                key={role}
                className="flex items-center justify-between rounded-sm border border-neutral-alphas-200 p-4"
              >
                <span className="typography-body-default-16px-semibold text-content-primary">
                  {role}
                </span>
                <span className="typography-body-small-14px-regular text-content-secondary">
                  Permissions
                </span>
              </div>
            ))}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithInputContent: Story = {
  name: "With Input Content",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent aria-label="Warnings" aria-describedby={undefined}>
        <DialogBody className="py-0">
          <p className="typography-header-heading-sm text-content-primary">What are warnings?</p>
          <p className="typography-body-default-16px-semibold mt-1 text-content-primary">
            Dialog title here
          </p>
          <p className="typography-body-default-16px-regular mt-2 text-content-secondary">
            Dialog body text goes here. Describe the content or provide information to the user.
          </p>
          <div className="mt-4 px-1 pb-1">
            <TextField label="Label" placeholder="You can choose field variant." fullWidth />
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const NoHeader: Story = {
  name: "No Header (Indent)",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm" aria-label="Sell 5 PTV pieces" aria-describedby={undefined}>
        <DialogBody>
          <p className="typography-header-heading-sm text-content-primary">Sell 5 PTV pieces</p>
          <p className="typography-body-default-16px-regular mt-2 text-content-secondary">
            You can try either:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li className="typography-body-default-16px-regular text-content-secondary">
              <strong className="text-content-primary">Creating a $100 post</strong>, so your
              subscribers can buy it.
            </li>
            <li className="typography-body-default-16px-regular text-content-secondary">
              <strong className="text-content-primary">Offer directly to a fan.</strong> Go to a
              chat with a Fan &gt; add image from vault &gt; set price &gt; send message
            </li>
          </ul>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary">Not now</Button>
          <Button variant="destructive" rightIcon={<ArrowRightIcon />}>
            Let&apos;s go
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const ScrollableContent: Story = {
  name: "Scrollable Content",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms and Conditions</DialogTitle>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 20 }, (_, i) => `paragraph-${i + 1}`).map((id) => (
            <p
              key={id}
              className="typography-body-default-16px-regular mb-4 text-content-secondary"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Decline</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

const PLANS = ["Monthly", "Yearly"] as const;

function EdgeControlsDialog() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]>("Monthly");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Choose a plan</DialogTitle>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-3">
          {PLANS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={plan === name}
              onClick={() => setPlan(name)}
              className={cn(
                "typography-body-default-16px-semibold rounded-md border border-border-primary p-4 text-left text-content-primary",
                "hover:ring-2 hover:ring-border-primary focus-visible:outline-none",
                plan === name &&
                  "ring-2 ring-brand-primary-default hover:ring-brand-primary-default",
              )}
            >
              {name}
            </button>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const EdgeControls: Story = {
  name: "Edge Controls",
  render: () => <EdgeControlsDialog />,
  play: openDialog,
};

const BODY_PADDING_CASES = [
  "",
  "px-1",
  "px-6",
  "p-0",
  "!p-0",
  "p-0!",
  "pl-4",
  "pr-4",
  "sm:px-2",
  "md:px-4",
  "px-[length:24px]",
  "data-[state=open]:pl-2",
] as const;

function measureBody(body: HTMLElement) {
  const dialog = body.closest<HTMLElement>("[role='dialog']");
  if (!dialog) throw new Error("DialogBody is outside a dialog");
  const style = getComputedStyle(dialog);
  const box = dialog.getBoundingClientRect();
  const rect = body.getBoundingClientRect();
  return {
    left: rect.left - (box.left + dialog.clientLeft + Number.parseFloat(style.paddingLeft)),
    right: box.right - dialog.clientLeft - Number.parseFloat(style.paddingRight) - rect.right,
  };
}

export const BodyPaddingOverrides: Story = {
  name: "Body Padding Overrides",
  tags: ["!dev", "!autodocs"],
  render: () => (
    <Dialog defaultOpen>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>Padding overrides</DialogTitle>
        {BODY_PADDING_CASES.map((padding) => (
          <DialogBody
            key={padding}
            data-testid={`body-${padding || "default"}`}
            className={padding}
          >
            {padding || "default"}
          </DialogBody>
        ))}
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    for (const padding of BODY_PADDING_CASES) {
      const edge = measureBody(await screen.findByTestId(`body-${padding || "default"}`));
      const expected = padding === "" ? -4 : 0;
      await expect({ padding, ...edge }).toEqual({ padding, left: expected, right: expected });
    }
  },
};

export const FullBodyClearance: Story = {
  name: "Full Body Clearance",
  tags: ["!dev", "!autodocs"],
  render: () => (
    <Dialog defaultOpen>
      <DialogContent size="full" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Full screen</DialogTitle>
        <DialogBody data-testid="full-body">Edge to edge</DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const edge = measureBody(await screen.findByTestId("full-body"));
    await expect(edge).toEqual({ left: 0, right: 0 });
  },
};

export const SingleAction: Story = {
  name: "Single Action",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader showClose={false}>
          <DialogTitle>Creating your avatar</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex justify-center">
            <Avatar size={88} fallback="JD" />
          </div>
          <p className="typography-body-default-16px-regular mt-4 text-content-secondary">
            Your avatar is being generated. This can take a few minutes. You can close this and
            we&apos;ll let you know when it&apos;s done.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const MobileSheet: Story = {
  name: "Mobile Sheet (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p className="typography-body-default-16px-regular text-content-secondary">
            On mobile viewports, the dialog slides up from the bottom with only top border radius,
            behaving like a bottom sheet.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const MobileCard: Story = {
  name: "Mobile Card (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm" mobilePresentation="card">
        <DialogHeader description="They'll no longer have access. You can invite them again anytime.">
          <DialogTitle>Remove a member</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex items-center gap-4">
            <Avatar size={48} fallback="LZ" alt="Lizzy" />
            <div className="flex flex-col">
              <span className="typography-body-default-16px-semibold text-content-primary">
                Lizzy
              </span>
              <span className="typography-body-small-14px-regular text-content-secondary">
                8k fans
              </span>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="destructive" size="48" className="w-full">
            Remove
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const MobileFullscreen: Story = {
  name: "Mobile Fullscreen (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="md" mobilePresentation="fullscreen" accent="ai">
        <DialogHeader closeLabel="Close">
          <DialogTitle>New post</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Below sm the dialog fills the screen like a page, padded for the safe areas. From sm up
            it is the card at its size.
          </DialogDescription>
        </DialogBody>
        <DialogFooter>
          <Button size="40" className="w-full">
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const MobileSheetTallContent: Story = {
  name: "Mobile Sheet — Tall Content (ENG-12221)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <p className="typography-body-default-16px-regular mb-3 text-content-secondary">
            Regression coverage for ENG-12221: on iOS in-app browsers (e.g. Instagram),{" "}
            <code>vh</code> reports taller than the actually-visible viewport, squishing/clipping
            sheet content. The sheet is capped by the <code>dialog-max-h-dynamic</code> utility (
            <code>85dvh</code> with an <code>85vh</code> fallback), stays scrollable, and its bottom
            padding grows for the safe-area / home-indicator inset instead of clipping the footer
            buttons.
          </p>
          {Array.from({ length: 12 }, (_, i) => `paragraph-${i + 1}`).map((id) => (
            <p
              key={id}
              className="typography-body-default-16px-regular mb-4 text-content-secondary"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const WithoutPortal: Story = {
  name: "Without Portal",
  render: () => (
    <div className="relative h-80 overflow-hidden rounded-lg border border-border-primary p-6">
      <p className="typography-body-small-14px-regular mb-4 text-content-secondary">
        Dialog renders inside this box instead of portaling to document.body.
      </p>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open Inline Dialog</Button>
        </DialogTrigger>
        <DialogContent portal={false} size="sm">
          <DialogHeader>
            <DialogTitle>Inline dialog</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <DialogDescription>
              Use portal=false when the dialog must stay in a specific DOM subtree.
            </DialogDescription>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /open inline dialog/i }));
  },
};

export const CustomOverlay: Story = {
  name: "Custom Overlay (backdrop blur)",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent overlayProps={{ className: "backdrop-blur-xl" }}>
        <DialogHeader>
          <DialogTitle>Custom overlay</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            `overlayProps` forwards to the default overlay, letting consumers apply a custom
            backdrop treatment (e.g. the v2 Modal backdrop blur) without replacing it.
          </DialogDescription>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

/** `overlayProps={{ variant: "heavy" }}` darkens and blurs the page, for focused flows such as a composer. */
export const HeavyOverlay: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent overlayProps={{ variant: "heavy" }}>
        <DialogHeader>
          <DialogTitle>New Post</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <TextArea placeholder="Write a caption..." aria-label="Caption" fullWidth />
        </DialogBody>
        <DialogFooter>
          <Button>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const RemoveMembers: Story = {
  name: "Remove Members",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            The following members will be removed from your team.
          </DialogDescription>
          <div className="mt-3 flex gap-2">
            <Chip leftIcon={<Avatar size={24} fallback="TC" alt="Talented Chatter" />}>
              Talented Chatter
            </Chip>
            <Chip leftIcon={<Avatar size={24} fallback="TR" alt="The Rock" />}>The Rock</Chip>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">No, wait</Button>
          </DialogClose>
          <Button variant="destructive">Remove</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

export const ClosesWithExitAnimation: Story = {
  render: () => (
    <Dialog>
      <style>
        {"@keyframes story-dialog-out { to { opacity: 0; transform: translateY(8px); } }"}
      </style>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent className="data-[state=closed]:[animation:story-dialog-out_200ms_ease-in_forwards]">
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await openDialog({ canvasElement } as Parameters<NonNullable<Story["play"]>>[0]);
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog).toHaveAttribute("data-state", "open"));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute("data-state", "closed");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};

const STORY_PHOTO_URL =
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&h=1800&fit=crop";

export const FullScreenMedia: Story = {
  name: "Full screen (media viewer)",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="full" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Photo</DialogTitle>
        <img src={STORY_PHOTO_URL} alt="" className="size-full object-contain" />
        <DialogClose asChild>
          <IconButton
            variant="secondary"
            size="40"
            icon={<CloseIcon />}
            aria-label="Close"
            className="absolute top-4 right-4"
          />
        </DialogClose>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};

/**
 * `aside` hangs a companion panel 40px off the card's right edge while the card stays
 * centred, for context such as the list of items being created. It shows from 1360px
 * wide (1440px for the `lg` size).
 */
export const WithAside: Story = {
  parameters: {
    layout: "fullscreen",
    chromatic: {
      modes: themeModes("-1440", { viewport: 1440 }),
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Iq9ctjP7rhIKI3PGSbduNL/Fanvue-Exploration?node-id=10227-181520",
    },
  },
  render: () => (
    <div className="h-screen w-screen p-8">
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>
        <DialogContent
          accent="ai"
          className="sm:max-w-[500px]"
          asideLabel="Items in this flow"
          aside={
            <div className="flex flex-col gap-6">
              <p className="typography-body-small-14px-regular text-content-tertiary">
                Items in this flow
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="typography-body-default-16px-semibold text-content-primary">
                    Item 1
                  </span>
                  <Pill variant="green">Done</Pill>
                </div>
                <div className="flex items-center justify-between">
                  <span className="typography-body-default-16px-semibold text-content-primary">
                    Current item
                  </span>
                  <Button size="24" variant="secondary">
                    In progress
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="typography-body-default-16px-regular text-content-secondary">
                    Add an item (max 10)
                  </span>
                  <Button size="24">Add</Button>
                </div>
              </div>
            </div>
          }
        >
          <DialogHeader>
            <DialogTitle>New item</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <TextArea placeholder="Describe the item..." aria-label="Description" />
          </DialogBody>
          <DialogFooter>
            <Button>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
};

function AsideFallbackDialog({
  mobilePresentation,
}: {
  mobilePresentation: "sheet" | "fullscreen";
}) {
  return (
    <div className="h-screen w-screen p-8">
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>
        <DialogContent
          accent="ai"
          mobilePresentation={mobilePresentation}
          asideLabel="Items in this flow"
          aside={
            <p className="typography-body-small-14px-regular text-content-tertiary">
              Items in this flow
            </p>
          }
          asideFallback={
            <button
              type="button"
              className="flex shrink-0 items-center justify-between gap-4 sm:rounded-sm sm:bg-surface-secondary sm:px-4 sm:py-3"
            >
              <span className="typography-body-small-14px-regular text-content-tertiary">
                Items in this flow
              </span>
              <span className="typography-body-default-16px-semibold text-content-primary">
                Current item
              </span>
            </button>
          }
        >
          <DialogHeader>
            <DialogTitle>New item</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <TextArea placeholder="Describe the item..." aria-label="Description" />
          </DialogBody>
          <DialogFooter>
            <Button>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const WithAsideFallback: Story = {
  parameters: {
    layout: "fullscreen",
    chromatic: {
      modes: {
        "light-1024": { theme: "light", viewport: 1024 },
        "light-1440": { theme: "light", viewport: 1440 },
        "light-mobile": { theme: "light", viewport: 375 },
        "dark-mobile": { theme: "dark", viewport: 375 },
      },
    },
  },
  render: () => <AsideFallbackDialog mobilePresentation="fullscreen" />,
};

/** The aside fallback in the bottom sheet: it ends the card, without docking to the edge. */
export const WithAsideFallbackSheet: Story = {
  name: "With aside fallback, sheet (375px)",
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: {
        "light-mobile": { theme: "light", viewport: 375 },
      },
    },
  },
  render: () => <AsideFallbackDialog mobilePresentation="sheet" />,
};

function MultiStepDialog() {
  const [step, setStep] = useState(0);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent step={step} aria-describedby={undefined}>
        <DialogHeader onBack={step > 0 ? () => setStep(0) : undefined}>
          <DialogTitle>{step === 0 ? "Payout settings" : "Edit bank account"}</DialogTitle>
        </DialogHeader>
        {step === 0 ? (
          <>
            <DialogBody>
              <p className="typography-body-default-16px-regular text-content-secondary">
                Payouts go to your bank account every Monday.
              </p>
            </DialogBody>
            <DialogFooter>
              <Button variant="secondary" onClick={() => setStep(1)}>
                Edit bank account
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogBody className="flex flex-col gap-4">
              <TextField label="Account holder" defaultValue="Alex Moans" fullWidth />
              <TextField label="Sort code" defaultValue="12-34-56" fullWidth />
              <TextField label="Account number" defaultValue="12345678" fullWidth />
            </DialogBody>
            <DialogFooter>
              <Button onClick={() => setStep(0)}>Save</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

const walkSteps: Story["play"] = async (context) => {
  await openDialog?.(context);
  await userEvent.click(await screen.findByRole("button", { name: "Edit bank account" }));
  await expect(await screen.findByRole("dialog", { name: "Edit bank account" })).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Go back" }));
  await expect(await screen.findByRole("dialog", { name: "Payout settings" })).toBeVisible();
};

/**
 * Give `DialogContent` a `step` and it animates between views: the dialog morphs to the new
 * view's height and the view slides in from the right going deeper, or from the left going back.
 * A lone footer action fills the width.
 */
export const MultiStep: Story = {
  name: "Multi-step",
  render: () => <MultiStepDialog />,
  play: walkSteps,
};

/** On mobile the sheet turns into the deeper view in place, with the action at the very bottom. */
export const MultiStepMobile: Story = {
  name: "Multi-step Mobile Sheet (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => <MultiStepDialog />,
  play: walkSteps,
};

/** On mobile, `mobilePresentation="card"` floats 8px from the sides and is anchored 8px above the bottom edge. */
export const MobileCardConfirmation: Story = {
  name: "Mobile Card — Confirmation (375px)",
  tags: ["!autodocs"],
  parameters: {
    viewport: { defaultViewport: "mobile1" },
    chromatic: {
      modes: themeModes("-mobile", { viewport: 375 }),
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent size="sm" mobilePresentation="card">
        <DialogHeader>
          <DialogTitle>Delete this tag?</DialogTitle>
          <DialogDescription>
            It comes off every fan it's on. You can't undo this.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="pt-6">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: openDialog,
};
