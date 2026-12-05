import * as React from "react";
import { cn } from "@/utils/cn";
import { useIconArtwork } from "./IconArtwork";
import { IconDefaultsContext } from "./IconDefaults";
import { ICON_SIZE_CLASS } from "./iconSizeClass";
import { ICON_SPIN_CLASS } from "./iconSpinClass";
import type { BaseIconProps, IconPath, IconVariants } from "./types";

const LAYER_TRANSITION =
  "motion-safe:transition-opacity motion-safe:duration-150 motion-safe:ease-in-out";

interface InternalBaseIconProps extends BaseIconProps {
  variants: IconVariants;
  /** Artwork drawn instead of `variants` unless an `IconArtworkProvider` selects `"latest"`. */
  previousVariants?: IconVariants;
}

const renderPath = (p: IconPath, clipId?: string) =>
  p.sw !== undefined ? (
    <path
      key={p.d}
      d={p.d}
      stroke="currentColor"
      strokeWidth={p.sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p.op}
      clipPath={clipId && `url(#${clipId})`}
    />
  ) : (
    <path
      key={p.d}
      d={p.d}
      fill="currentColor"
      fillRule={p.eo ? "evenodd" : undefined}
      clipRule={p.eo ? "evenodd" : undefined}
      opacity={p.op}
    />
  );

const renderDrawn = (p: IconPath, id: string) =>
  p.clip ? (
    <React.Fragment key={p.d}>
      <clipPath id={id}>
        <path d={p.clip} />
      </clipPath>
      {renderPath(p, id)}
    </React.Fragment>
  ) : (
    renderPath(p)
  );

/**
 * Draws a variant's paths. Knockout strokes (`ko`) go into a mask over the
 * rest, so they cut through the shapes beneath them. A shape that shares its
 * outline with a knockout is drawn on top, so the knockout reads as a gap
 * around it (Figma's outside-aligned separator strokes).
 */
const renderLayer = (paths: readonly IconPath[], size: number, idPrefix: string) => {
  const knockouts = paths.filter((p) => p.ko);
  const drawn = paths.filter((p) => !p.ko);
  const draw = (list: readonly IconPath[]) =>
    list.map((p) => renderDrawn(p, `${idPrefix}-c${paths.indexOf(p)}`));
  if (knockouts.length === 0) return draw(drawn);
  const onTop = drawn.filter((p) => knockouts.some((k) => k.d === p.d));
  const maskId = `${idPrefix}-m`;
  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={size} height={size}>
        <rect width={size} height={size} fill="white" />
        {knockouts.map((p) => (
          <path
            key={p.d}
            d={p.d}
            stroke="black"
            strokeWidth={p.sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </mask>
      <g mask={`url(#${maskId})`}>{draw(drawn.filter((p) => !onTop.includes(p)))}</g>
      {draw(onTop)}
    </>
  );
};

const useArtworkVariants = (latest: IconVariants, previous?: IconVariants) => {
  const artwork = useIconArtwork();
  return artwork === "previous" && previous ? previous : latest;
};

/**
 * Internal renderer for prop-based icons. Each public icon (e.g. `HeartIcon`)
 * is a thin wrapper that supplies its own `variants` table and re-exports
 * {@link BaseIconProps} as `*IconProps`. Not exported from the package.
 *
 * When a `filled` variant exists, both layers are rendered simultaneously and
 * the `filled` prop crossfades between them. The same `<svg>` and `<g>` nodes
 * persist across toggles so the transition is visible rather than an instant
 * remount.
 */
export const BaseIcon = React.forwardRef<SVGSVGElement, InternalBaseIconProps>(
  (
    {
      variants: latestVariants,
      previousVariants,
      size: sizeProp,
      filled: filledProp,
      spin = false,
      className,
      ...props
    },
    ref,
  ) => {
    const variants = useArtworkVariants(latestVariants, previousVariants);
    const defaults = React.useContext(IconDefaultsContext);
    const idPrefix = `icon-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
    // A container default only applies when the icon has artwork for it, so an
    // icon drawn at 24/32 only, or without a filled 16, keeps its own look.
    const size =
      sizeProp ?? (defaults.size !== undefined && variants[defaults.size] ? defaults.size : 24);
    const filled = filledProp ?? (defaults.filled && variants[size]?.filled ? true : undefined);
    const v = variants[size];
    const outlined = v?.outlined ?? [];
    const filledPaths = v?.filled;
    const showFilled = !!(filled && filledPaths);

    if (filled && !filledPaths && v && process.env.NODE_ENV !== "production") {
      console.warn(
        `[fanvue/ui] Icon at size=${size} has no 'filled' variant; falling back to outlined.`,
      );
    }

    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-hidden="true"
        className={cn(ICON_SIZE_CLASS[size], spin && ICON_SPIN_CLASS, className)}
        {...props}
      >
        <g className={cn(LAYER_TRANSITION, showFilled ? "opacity-0" : "opacity-100")}>
          {renderLayer(outlined, size, `${idPrefix}-o`)}
        </g>
        {filledPaths && (
          <g className={cn(LAYER_TRANSITION, showFilled ? "opacity-100" : "opacity-0")}>
            {renderLayer(filledPaths, size, `${idPrefix}-f`)}
          </g>
        )}
      </svg>
    );
  },
);

BaseIcon.displayName = "BaseIcon";
