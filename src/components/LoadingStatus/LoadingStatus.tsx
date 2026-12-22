import * as React from "react";
import { cn } from "../../utils/cn";

/** Gives a screen reader time to register the empty region before its text changes. */
const ANNOUNCE_DELAY_MS = 100;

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
 * Keep it mounted for the whole life of the surface and toggle `loading`. A live
 * region that mounts with its text already in it is often not announced at all,
 * so the region always starts empty, on the server too, and `label` is added
 * about 100 ms after loading starts. It empties as soon as loading ends.
 *
 * @example
 * ```tsx
 * <LoadingStatus loading={isPending} label={t("loading")} />
 * {isPending ? <Skeleton width={120} /> : <Figure value={value} />}
 * ```
 */
export const LoadingStatus = React.forwardRef<HTMLSpanElement, LoadingStatusProps>(
  ({ loading, label, className, ...props }, ref) => {
    const [announced, setAnnounced] = React.useState("");

    React.useEffect(() => {
      if (!loading) {
        setAnnounced("");
        return;
      }
      const timer = setTimeout(() => setAnnounced(label), ANNOUNCE_DELAY_MS);
      return () => clearTimeout(timer);
    }, [loading, label]);

    return (
      // biome-ignore lint/a11y/useSemanticElements: <output> is not reliably announced as a live region; role="status" is the established pattern
      <span ref={ref} className={cn("sr-only", className)} {...props} role="status">
        {loading ? announced : ""}
      </span>
    );
  },
);

LoadingStatus.displayName = "LoadingStatus";
