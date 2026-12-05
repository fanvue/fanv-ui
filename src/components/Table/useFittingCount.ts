import * as React from "react";

/**
 * Narrowest a truncated item may be: the tag's padding and remove button (32px) plus a few
 * characters and an ellipsis. At this width a long name can be cut too. Narrower than this, an item
 * folds into the overflow indicator instead.
 */
const MIN_TRUNCATED_WIDTH = 104;

/** How many leading items show whole, and the width of the one after them when it shows cut. */
export interface Fitting {
  /** Items that fit whole. -1 when the row is narrower than the overflow indicator itself. */
  count: number;
  /** Width in px of the item after the whole ones, shown truncated. Unset when none is. */
  truncatedWidth?: number;
}

function countFitting(available: DOMRect, items: DOMRect[], indicator?: DOMRect): Fitting | null {
  const last = items.at(-1);
  if (!last || !indicator || indicator.width <= 0) return null;
  if (available.width < indicator.width) return { count: -1 };
  if (last.right - available.left <= available.width) return { count: items.length };
  const gap = indicator.left - last.right;
  const count = items.findIndex(
    (item) => item.right - available.left + gap + indicator.width > available.width,
  );
  const previous = items[count - 1];
  const start = previous ? previous.right - available.left + gap : 0;
  const trailing = count === items.length - 1 ? 0 : gap + indicator.width;
  const truncatedWidth = Math.floor(available.width - start - trailing);
  return truncatedWidth >= MIN_TRUNCATED_WIDTH ? { count, truncatedWidth } : { count };
}

/**
 * Returns how many leading items fit in a row, or `null` while the row cannot be measured (SSR,
 * jsdom, `display: none`), in which case the caller shows them all. It returns a count of -1 when
 * the row is narrower than the indicator itself, so the caller can show nothing rather than overlap.
 *
 * `rulerRef` is an invisible element as wide as the space the items may take. Its only child is a
 * replica row holding every item at its natural width, followed by the widest overflow indicator
 * ("+N"). Because the replica always holds every item, the count it yields never changes the
 * widths that decided it, so showing or hiding the indicator cannot cause another update. The
 * indicator's width is reserved unless every item fits. When the next item does not fit whole but
 * at least 104px is left for it beside the indicator, `truncatedWidth` is that width, so the caller
 * can show the item cut to it. Below that the item folds into the indicator.
 */
export function useFittingCount(
  rulerRef: React.RefObject<HTMLElement | null>,
  itemCount: number,
): Fitting | null {
  const [fitting, setFitting] = React.useState<Fitting | null>(null);

  const evaluate = React.useCallback(() => {
    const ruler = rulerRef.current;
    const replica = ruler?.firstElementChild;
    if (!ruler || !replica) return;
    const rects = Array.from(replica.children, (child) => child.getBoundingClientRect());
    const next = countFitting(
      ruler.getBoundingClientRect(),
      rects.slice(0, itemCount),
      rects.at(-1),
    );
    setFitting((current) =>
      current?.count === next?.count && current?.truncatedWidth === next?.truncatedWidth
        ? current
        : next,
    );
  }, [rulerRef, itemCount]);

  React.useLayoutEffect(evaluate);

  React.useEffect(() => {
    const ruler = rulerRef.current;
    const replica = ruler?.firstElementChild;
    if (!ruler || !replica) return;
    const observer = new ResizeObserver(evaluate);
    observer.observe(ruler);
    observer.observe(replica);
    return () => observer.disconnect();
  }, [rulerRef, evaluate]);

  return fitting;
}
