import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { expect, within } from "storybook/test";
import { DatePicker } from "./DatePicker";

const DEFAULT_MONTH = new Date(2026, 1);

const pickerStyles = (grid: HTMLElement) => {
  const picker = grid.closest("[data-mode]")?.parentElement;
  if (!picker) throw new Error("No DatePicker around the grid");
  return getComputedStyle(picker);
};

const withShadowRoom: Decorator = (Story) => (
  <div className="p-8">
    <Story />
  </div>
);

const meta = {
  title: "Components/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/S8zFdcOjt4qN4PrwntuCdt/Fanvue-Library?node-id=17004-106984&m=dev",
    },
  },
  tags: ["autodocs"],
  decorators: [withShadowRoom],
  argTypes: {
    variant: {
      control: "select",
      options: ["single", "double"],
    },
    showFooter: { control: "boolean" },
    surface: {
      control: "select",
      options: ["card", "none"],
    },
    cancelLabel: { control: "text" },
    applyLabel: { control: "text" },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>();
    return (
      <DatePicker
        mode="single"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        onApply={() => console.log("Applied:", selected)}
        onCancel={() => setSelected(undefined)}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const styles = pickerStyles(within(canvasElement).getByRole("grid"));
    await expect(styles.padding).toBe("24px");
    await expect(styles.borderWidth).toBe("1px");
    await expect(styles.borderRadius).not.toBe("0px");
    await expect(styles.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(styles.boxShadow).not.toBe("none");
    await expect(styles.backdropFilter).not.toBe("none");
  },
};

export const SingleSelection: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 1, 15));
    return (
      <DatePicker
        mode="single"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        onApply={() => console.log("Applied:", selected)}
        onCancel={() => setSelected(undefined)}
      />
    );
  },
};

export const RangeSelection: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 1, 9),
      to: new Date(2026, 1, 19),
    });
    return (
      <DatePicker
        mode="range"
        defaultMonth={DEFAULT_MONTH}
        selected={range}
        onSelect={setRange}
        onApply={() => console.log("Applied:", range)}
        onCancel={() => setRange(undefined)}
      />
    );
  },
};

export const DoubleMonth: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 1, 9),
      to: new Date(2026, 2, 4),
    });
    return (
      <DatePicker
        mode="range"
        variant="double"
        defaultMonth={DEFAULT_MONTH}
        selected={range}
        onSelect={setRange}
        onApply={() => console.log("Applied:", range)}
        onCancel={() => setRange(undefined)}
      />
    );
  },
};

export const WithoutFooter: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>();
    return (
      <DatePicker
        mode="single"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        showFooter={false}
      />
    );
  },
};

export const WithoutSurface: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>();
    return (
      <div className="flex flex-col items-center gap-6 rounded-xl bg-surface-secondary p-4">
        {(["40", "32"] as const).map((size) => (
          <DatePicker
            key={size}
            mode="range"
            surface="none"
            size={size}
            defaultMonth={DEFAULT_MONTH}
            selected={range}
            onSelect={setRange}
            showFooter={false}
          />
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const grids = within(canvasElement).getAllByRole("grid");
    await expect(grids).toHaveLength(2);
    for (const grid of grids) {
      const styles = pickerStyles(grid);
      await expect(styles.padding).toBe("0px");
      await expect(styles.borderWidth).toBe("0px");
      await expect(styles.borderRadius).toBe("0px");
      await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
      await expect(styles.boxShadow).toBe("none");
      await expect(styles.backdropFilter).toBe("none");
    }
  },
};

export const CustomLabels: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>();
    return (
      <DatePicker
        mode="single"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        cancelLabel="Reset"
        applyLabel="Confirm"
        onApply={() => console.log("Applied:", selected)}
        onCancel={() => setSelected(undefined)}
      />
    );
  },
};

export const WithDisabledDates: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>();
    return (
      <DatePicker
        mode="single"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        disabled={{ before: new Date(2026, 1, 10) }}
      />
    );
  },
};

export const WithInputTrigger: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<Date | undefined>();

    const formatted = selected
      ? selected.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "";

    return (
      <div className="relative inline-block">
        <input
          type="text"
          readOnly
          placeholder="Select a date…"
          value={formatted}
          onClick={() => setOpen((prev) => !prev)}
          className="w-56 cursor-pointer rounded-xs border border-neutral-alphas-200 bg-background-primary px-3 py-2 text-content-primary text-sm placeholder:text-content-secondary focus:outline-none focus:ring-2 focus:ring-brand-secondary-default"
        />

        {open && (
          <div className="absolute top-full left-0 z-50 mt-2">
            <DatePicker
              mode="single"
              defaultMonth={DEFAULT_MONTH}
              selected={selected}
              onSelect={setSelected}
              onApply={() => setOpen(false)}
              onCancel={() => {
                setSelected(undefined);
                setOpen(false);
              }}
            />
          </div>
        )}
      </div>
    );
  },
};

export const CompactSingle: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 1, 15));
    return (
      <DatePicker
        mode="single"
        size="32"
        defaultMonth={DEFAULT_MONTH}
        selected={selected}
        onSelect={setSelected}
        showFooter={false}
      />
    );
  },
};

export const CompactDoubleMonth: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 1, 9),
      to: new Date(2026, 2, 4),
    });
    return (
      <DatePicker
        mode="range"
        variant="double"
        size="32"
        defaultMonth={DEFAULT_MONTH}
        selected={range}
        onSelect={setRange}
        onCancel={() => setRange(undefined)}
      />
    );
  },
};

export const CompactRange: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 1, 9),
      to: new Date(2026, 1, 19),
    });
    return (
      <DatePicker
        mode="range"
        size="32"
        defaultMonth={DEFAULT_MONTH}
        selected={range}
        onSelect={setRange}
        onApply={() => console.log("Applied:", range)}
        onCancel={() => setRange(undefined)}
      />
    );
  },
};
