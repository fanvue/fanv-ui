import type { Meta, StoryObj } from "@storybook/react";
import { InfoCircleIcon } from "../Icons/InfoCircleIcon";
import { InfoBox, InfoBoxContent, InfoBoxTrigger } from "./InfoBox";

const meta: Meta<typeof InfoBoxContent> = {
  title: "Components/InfoBox",
  component: InfoBoxContent,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=20279-4575",
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof InfoBoxContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent heading="Title">Info text</InfoBoxContent>
    </InfoBox>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        icon={<InfoCircleIcon className="size-5 text-content-primary-inverted" />}
        heading="Title"
      >
        Info text
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const WithPill: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        heading="Title"
        pill={
          <span className="typography-description-12px-semibold rounded-full bg-buttons-primary-default px-3 py-1 text-content-primary-inverted">
            Example
          </span>
        }
      >
        Info text
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const WithActions: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        heading="Title"
        primaryAction={{ label: "OK" }}
        secondaryAction={{ label: "Dismiss" }}
      >
        Info text
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const Full: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        icon={<InfoCircleIcon className="size-5 text-content-primary-inverted" />}
        heading="Title"
        pill={
          <span className="typography-description-12px-semibold rounded-full bg-buttons-primary-default px-3 py-1 text-content-primary-inverted">
            Example
          </span>
        }
        primaryAction={{ label: "OK" }}
        secondaryAction={{ label: "Dismiss" }}
      >
        Info text
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const WithClose: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        heading="Send GIFs straight from your chats."
        onClose={() => {}}
        primaryAction={{ label: "Get started" }}
      >
        Search the library, tap, and send.
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const NoTitle: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent onClose={() => {}} primaryAction={{ label: "Get started" }}>
        Send GIFs straight from your chats. Search the library, tap, and send.
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const WithStatus: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent onClose={() => {}} status="1 of 3" primaryAction={{ label: "Next" }}>
        Send GIFs straight from your chats. Search the library, tap, and send.
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const Compact: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent size="compact" onClose={() => {}}>
        GIFs in chat
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const BottomPlacement: Story = {
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent side="bottom" heading="Title">
        Info text
      </InfoBoxContent>
    </InfoBox>
  ),
};

export const NarrowViewport: Story = {
  name: "Narrow Viewport (constraint)",
  parameters: {
    layout: "fullscreen",
    chromatic: {
      modes: {
        "light-narrow": { theme: "light", viewport: 375 },
        "dark-narrow": { theme: "dark", viewport: 375 },
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          height: "200px",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        <Story />
      </div>
    ),
  ],
  render: () => (
    <InfoBox defaultOpen>
      <InfoBoxTrigger asChild>
        <button type="button" className="text-content-secondary">
          <InfoCircleIcon className="size-5" />
        </button>
      </InfoBoxTrigger>
      <InfoBoxContent
        icon={<InfoCircleIcon className="size-5 text-content-primary-inverted" />}
        heading="Title"
        primaryAction={{ label: "OK" }}
        secondaryAction={{ label: "Dismiss" }}
      >
        This is a long info box that tests how the component handles content in a very narrow
        viewport where vertical space is limited. The info box should stay within bounds and not
        overflow.
      </InfoBoxContent>
    </InfoBox>
  ),
};
