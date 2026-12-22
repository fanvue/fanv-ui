import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { NON_VISUAL_STORY_PARAMETERS } from "../../storybook";
import { Button } from "../Button/Button";
import { Skeleton } from "../Skeleton/Skeleton";
import { LoadingStatus } from "./LoadingStatus";

const meta = {
  title: "Components/LoadingStatus",
  component: LoadingStatus,
  parameters: {
    ...NON_VISUAL_STORY_PARAMETERS,
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    loading: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof LoadingStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { loading: true, label: "Loading" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole("status");
    await waitFor(() => expect(region).toHaveTextContent("Loading"));
    const { width, height } = region.getBoundingClientRect();
    await expect({ width, height }).toEqual({ width: 1, height: 1 });
  },
};

/** Sits beside skeletons hidden from screen readers, and stays mounted while `loading` flips. */
export const WithSkeletons: Story = {
  args: { loading: true, label: "Loading earnings" },
  render: function Render(args) {
    const [loading, setLoading] = React.useState(args.loading);
    return (
      <div className="flex w-64 flex-col gap-3">
        <LoadingStatus loading={loading} label={args.label} />
        {loading ? (
          <div aria-hidden="true">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        ) : (
          <p className="typography-body-default-16px-regular text-content-primary">$1,234.56</p>
        )}
        <Button variant="secondary" size="32" onClick={() => setLoading((value) => !value)}>
          {loading ? "Finish loading" : "Load again"}
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole("status");
    await waitFor(() => expect(region).toHaveTextContent("Loading earnings"));
    await userEvent.click(canvas.getByRole("button", { name: "Finish loading" }));
    await expect(canvas.getByRole("status")).toBe(region);
    await expect(region.textContent).toBe("");
    await expect(canvas.getByText("$1,234.56")).toBeInTheDocument();
  },
};
