import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import { V2_PALETTE_STORY_PARAMETERS } from "../storybook";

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
        style={{
          width: 80,
          height: 80,
          flexShrink: 0,
          backgroundColor: "var(--color-brand-secondary-muted)",
          border: "2px solid var(--color-brand-secondary-default)",
          borderRadius: `var(${token.variable})`,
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
  { name: "sm", round: "rounded-sm", smooth: "rounded-smooth-sm", px: 12 },
  { name: "md", round: "rounded-md", smooth: "rounded-smooth-md", px: 16 },
  { name: "lg", round: "rounded-lg", smooth: "rounded-smooth-lg", px: 24 },
] as const;

const SMOOTH_SCALE = 1.825;

const RING =
  "relative before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-border-strong before:content-['']";

function CornerSample({ className, label }: { className: string; label: string }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-2">
      <div
        data-testid={label}
        className={`${RING} ${className} size-32 bg-surface-secondary shadow-sm`}
      />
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
          <code>rounded-smooth-*</code> matches Figma corner smoothing at 100% in browsers that
          support <code>corner-shape</code>, and falls back to the plain <code>rounded-*</code>{" "}
          radius elsewhere. A ring on <code>::before</code> or <code>::after</code> follows the
          curve when it uses <code>border-radius: inherit</code>.
        </p>
      </div>
      {smoothSizes.map((size) => (
        <div key={size.name} className="flex gap-10">
          <CornerSample className={size.round} label={size.round} />
          <CornerSample className={size.smooth} label={size.smooth} />
        </div>
      ))}
      <div className="flex gap-10">
        <CornerSample className="rounded-full" label="rounded-full" />
        <CornerSample className="rounded-smooth-full" label="rounded-smooth-full" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const supported = CSS.supports("corner-shape", "squircle");
    for (const size of smoothSizes) {
      const round = getComputedStyle(canvas.getByTestId(size.round));
      const smoothElement = canvas.getByTestId(size.smooth);
      const smooth = getComputedStyle(smoothElement);
      const ring = getComputedStyle(smoothElement, "::before");
      await expect(round.borderTopLeftRadius).toBe(`${size.px}px`);
      if (supported) {
        await expect(round.getPropertyValue("corner-shape")).toBe("round");
        await expect(smooth.getPropertyValue("corner-shape")).toBe("squircle");
        await expect(Number.parseFloat(smooth.borderTopLeftRadius)).toBeCloseTo(
          size.px * SMOOTH_SCALE,
        );
        await expect(ring.getPropertyValue("corner-shape")).toBe("squircle");
        await expect(ring.borderTopLeftRadius).toBe(smooth.borderTopLeftRadius);
      } else {
        await expect(smooth.borderTopLeftRadius).toBe(`${size.px}px`);
      }
    }
    const pill = getComputedStyle(canvas.getByTestId("rounded-full"));
    const smoothPill = getComputedStyle(canvas.getByTestId("rounded-smooth-full"));
    await expect(smoothPill.borderTopLeftRadius).toBe(pill.borderTopLeftRadius);
    await expect(smoothPill.getPropertyValue("corner-shape")).toBe(
      pill.getPropertyValue("corner-shape"),
    );
  },
};
