import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { tokenRadius, V2_PALETTE_STORY_PARAMETERS } from "../storybook";

const meta = {
  title: "Foundations/Border Radius",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    actions: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

type RadiusToken = {
  name: string;
  variable: string;
  tailwind: string;
  value: string;
};

const radiusTokens: RadiusToken[] = [
  { name: "xs", variable: "--radius-xs", tailwind: "rounded-xs", value: "8px" },
  { name: "sm", variable: "--radius-sm", tailwind: "rounded-sm", value: "12px" },
  { name: "md", variable: "--radius-md", tailwind: "rounded-md", value: "16px" },
  { name: "lg", variable: "--radius-lg", tailwind: "rounded-lg", value: "24px" },
  { name: "xl", variable: "--radius-xl", tailwind: "rounded-xl", value: "32px" },
  { name: "2xl", variable: "--radius-2xl", tailwind: "rounded-2xl", value: "40px" },
  { name: "full", variable: "--radius-full", tailwind: "rounded-full", value: "9999px" },
];

function RadiusCard({ token }: { token: RadiusToken }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "16px 0",
        borderBottom: "1px solid var(--color-neutral-alphas-100)",
      }}
    >
      <div
        className={token.tailwind}
        style={{
          width: 80,
          height: 80,
          flexShrink: 0,
          backgroundColor: "var(--color-brand-secondary-muted)",
          border: "2px solid var(--color-brand-secondary-default)",
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: "var(--color-content-primary)",
            marginBottom: 2,
          }}
        >
          {token.name}
        </div>
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 12,
            color: "var(--color-content-secondary)",
          }}
        >
          {token.value}
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 6,
          }}
        >
          <code
            style={{
              fontSize: 11,
              fontFamily: "monospace",
              padding: "2px 6px",
              borderRadius: 4,
              backgroundColor: "var(--color-neutral-alphas-100)",
              color: "var(--color-brand-secondary-default)",
            }}
          >
            {token.tailwind}
          </code>
          <code
            style={{
              fontSize: 11,
              fontFamily: "monospace",
              padding: "2px 6px",
              borderRadius: 4,
              backgroundColor: "var(--color-neutral-alphas-100)",
              color: "var(--color-content-tertiary)",
            }}
          >
            var({token.variable})
          </code>
        </div>
      </div>
    </div>
  );
}

export const Scale: Story = {
  render: () => (
    <div style={{ padding: "40px 48px", maxWidth: 960, fontFamily: "Inter, sans-serif" }}>
      <h1
        style={{
          fontSize: 32,
          fontWeight: 800,
          color: "var(--color-content-primary)",
          margin: "0 0 8px",
        }}
      >
        Border Radius
      </h1>
      <p
        style={{
          fontSize: 16,
          color: "var(--color-content-secondary)",
          margin: "0 0 12px",
          maxWidth: 640,
          lineHeight: 1.5,
        }}
      >
        A 7-step radius scale from subtle rounding to fully circular. Use Tailwind's{" "}
        <code style={{ fontFamily: "monospace", fontSize: 14 }}>rounded-*</code> utilities or
        reference the CSS custom properties directly.
      </p>
      <div
        style={{
          display: "flex",
          gap: 8,
          margin: "0 0 40px",
          flexWrap: "wrap",
        }}
      >
        <code
          style={{
            fontSize: 13,
            fontFamily: "monospace",
            color: "var(--color-content-tertiary)",
            padding: "8px 12px",
            backgroundColor: "var(--color-neutral-alphas-100)",
            borderRadius: 6,
          }}
        >
          rounded-md
        </code>
        <code
          style={{
            fontSize: 13,
            fontFamily: "monospace",
            color: "var(--color-content-tertiary)",
            padding: "8px 12px",
            backgroundColor: "var(--color-neutral-alphas-100)",
            borderRadius: 6,
          }}
        >
          rounded-t-lg
        </code>
        <code
          style={{
            fontSize: 13,
            fontFamily: "monospace",
            color: "var(--color-content-tertiary)",
            padding: "8px 12px",
            backgroundColor: "var(--color-neutral-alphas-100)",
            borderRadius: 6,
          }}
        >
          rounded-full
        </code>
      </div>

      {radiusTokens.map((token) => (
        <RadiusCard key={token.name} token={token} />
      ))}
    </div>
  ),
};

const smoothSizes = [
  { token: "rounded-sm", round: "rounded-[12px]", px: 12 },
  { token: "rounded-md", round: "rounded-[16px]", px: 16 },
  { token: "rounded-lg", round: "rounded-[24px]", px: 24 },
] as const;

const RING =
  "relative before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-border-strong before:content-['']";

function CornerSample({ className, label }: { className: string; label: string }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-2">
      <div
        data-testid={label}
        className={`${RING} ${className} size-32 bg-surface-secondary shadow-sm`}
      >
        <div data-testid={`${label} child`} className="size-full rounded-[inherit]" />
        <div data-testid={`${label} token reader`} style={{ borderRadius: "var(--radius-md)" }} />
      </div>
      <figcaption className="typography-description-12px-regular font-mono text-content-secondary">
        {label}
      </figcaption>
    </figure>
  );
}

export const SmoothCorners: Story = {
  name: "Smooth corners",
  parameters: V2_PALETTE_STORY_PARAMETERS,
  globals: { palette: "v2" },
  render: () => (
    <div className="flex flex-col gap-6 bg-background-primary p-10 text-content-primary">
      <div className="max-w-xl">
        <h1 className="typography-header-heading-sm m-0 mb-2">Smooth corners</h1>
        <p className="typography-body-small-14px-regular m-0 text-content-secondary">
          Every <code>rounded-*</code> radius token draws Figma corner smoothing at 100% in browsers
          that support <code>corner-shape</code>, and the plain token radius elsewhere. Pills stay
          round, and so do arbitrary values such as <code>rounded-[16px]</code>, shown here for
          comparison.
        </p>
      </div>
      {smoothSizes.map((size) => (
        <div key={size.token} className="flex gap-10">
          <CornerSample className={size.round} label={size.round} />
          <CornerSample className={size.token} label={size.token} />
        </div>
      ))}
      <div className="flex gap-10">
        <CornerSample className="rounded-t-lg" label="rounded-t-lg" />
        <CornerSample className="rounded-sm md:rounded-lg" label="rounded-sm md:rounded-lg" />
        <CornerSample className="rounded-full" label="rounded-full" />
        <CornerSample className="rounded-md rounded-t-full" label="rounded-md rounded-t-full" />
        <CornerSample
          className="rounded-md md:rounded-[16px]"
          label="rounded-md md:rounded-[16px]"
        />
        <CornerSample
          className="rounded-md [--radius-md:4px]"
          label="rounded-md [--radius-md:4px]"
        />
        <CornerSample className="rounded-[8px] rounded-tl-xs" label="rounded-[8px] rounded-tl-xs" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const supported = CSS.supports("corner-shape", "squircle");
    const shape = (smooth: boolean) => (supported ? (smooth ? "squircle" : "round") : "");
    for (const size of smoothSizes) {
      const round = getComputedStyle(canvas.getByTestId(size.round));
      const element = canvas.getByTestId(size.token);
      const smooth = getComputedStyle(element);
      const ring = getComputedStyle(element, "::before");
      await expect(round.borderTopLeftRadius).toBe(`${size.px}px`);
      await expect(smooth.borderTopLeftRadius).toBe(tokenRadius(size.px));
      await expect(ring.borderTopLeftRadius).toBe(smooth.borderTopLeftRadius);
      const child = getComputedStyle(canvas.getByTestId(`${size.token} child`));
      await expect(child.borderTopLeftRadius).toBe(smooth.borderTopLeftRadius);
      await expect(round.getPropertyValue("corner-shape")).toBe(shape(false));
      await expect(smooth.getPropertyValue("corner-shape")).toBe(shape(true));
      await expect(ring.getPropertyValue("corner-shape")).toBe(shape(true));
      await expect(child.getPropertyValue("corner-shape")).toBe(shape(true));
      await expect(getComputedStyle(element, "::after").getPropertyValue("corner-shape")).toBe(
        shape(false),
      );
    }
    const wide = window.matchMedia("(width >= 1024px)").matches;
    const expectations: [string, string, string][] = [
      ["rounded-t-lg", "border-top-left-radius", tokenRadius(24)],
      ["rounded-t-lg", "corner-top-left-shape", shape(true)],
      ["rounded-t-lg", "border-bottom-left-radius", "0px"],
      ["rounded-t-lg", "corner-bottom-left-shape", shape(false)],
      ["rounded-sm md:rounded-lg", "border-top-left-radius", tokenRadius(wide ? 24 : 12)],
      ["rounded-sm md:rounded-lg", "corner-top-left-shape", shape(true)],
      ["rounded-lg token reader", "border-top-left-radius", "16px"],
      ["rounded-md rounded-t-full", "corner-top-left-shape", shape(false)],
      ["rounded-md rounded-t-full", "border-bottom-left-radius", tokenRadius(16)],
      ["rounded-md rounded-t-full", "corner-bottom-left-shape", shape(true)],
      ["rounded-md md:rounded-[16px]", "border-top-left-radius", wide ? "16px" : tokenRadius(16)],
      ["rounded-md md:rounded-[16px]", "corner-top-left-shape", shape(!wide)],
      ["rounded-md [--radius-md:4px]", "border-top-left-radius", tokenRadius(4)],
      ["rounded-[8px] rounded-tl-xs", "border-top-left-radius", "8px"],
      ["rounded-full", "border-top-left-radius", "9999px"],
      ["rounded-full", "corner-top-left-shape", shape(false)],
    ];
    for (const [id, property, value] of expectations) {
      const style = getComputedStyle(canvas.getByTestId(id));
      await expect(style.getPropertyValue(property), `${id} ${property}`).toBe(value);
    }
  },
};
