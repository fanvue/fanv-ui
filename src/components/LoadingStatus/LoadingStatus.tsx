import * as React from "react";
import { cn } from "../../utils/cn";

export interface LoadingStatusProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children" | "role"> {
  /** Whether the content this region describes is still loading. */
  loading: boolean;
  /** Translated text announced while `loading` is `true`, such as "Loading". */
  label: string;
}

/**
 * A visually hidden, polite status region that tells screen reader users that
 * content is on its way. Place it next to a loading state that is hidden from
 * assistive tech, such as a group of {@link Skeleton} placeholders.
 *
 * Keep it mounted for the whole life of the surface and toggle `loading`. The
 * region renders `label` while loading and nothing otherwise, so a screen
 * reader hears the text change. A live region that mounts with its text
 * already in it is often not announced at all.
 *
 * @example
 * ```tsx
 * <LoadingStatus loading={isPending} label={t("loading")} />
 * {isPending ? <Skeleton aria-hidden width={120} /> : <Figure value={value} />}
 * ```
 */
export const LoadingStatus = React.forwardRef<HTMLSpanElement, LoadingStatusProps>(
  ({ loading, label, className, ...props }, ref) => {
    return (
      // biome-ignore lint/a11y/useSemanticElements: <output> is not reliably announced as a live region; role="status" is the established pattern
      <span ref={ref} className={cn("sr-only", className)} {...props} role="status">
        {loading ? label : ""}
      </span>
    );
  },
);

LoadingStatus.displayName = "LoadingStatus";
