import * as React from "react";

// Movement, in CSS px, below which a press-and-release on a reorder row still
// counts as a click rather than a drag lift.
const REORDER_LIFT_THRESHOLD_PX = 4;

// Distance from a scrollable menu's top/bottom edge within which a lifted drag
// auto-scrolls it, and the fastest per-frame scroll step that ramps up as the
// pointer nears the edge.
const REORDER_AUTOSCROLL_ZONE_PX = 32;
const REORDER_AUTOSCROLL_MAX_STEP_PX = 8;

function findScrollableAncestor(element: HTMLElement): HTMLElement | null {
  let current = element.parentElement;
  while (current !== null) {
    const { overflowY } = getComputedStyle(current);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      current.scrollHeight > current.clientHeight
    ) {
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

// How far past the auto-scroll zone the pointer sits: negative above the top
// zone, positive below the bottom one, 0 when it is clear of both.
function edgeOvershoot(rect: DOMRect, y: number): number {
  if (y < rect.top + REORDER_AUTOSCROLL_ZONE_PX) return y - (rect.top + REORDER_AUTOSCROLL_ZONE_PX);
  if (y > rect.bottom - REORDER_AUTOSCROLL_ZONE_PX) {
    return y - (rect.bottom - REORDER_AUTOSCROLL_ZONE_PX);
  }
  return 0;
}

const POSITIONED = new Set(["relative", "absolute", "fixed", "sticky"]);

// The z-index a row's surface paints at, or null when no positioned ancestor
// carries one. The row's own menu / dialog element is not the place to read
// it: Radix's popper copies the content's z-index onto its wrapper, which is
// where the browser applies it — and a host may raise the wrapper further
// (eden lifts `[data-radix-popper-content-wrapper]` above dialogs with
// `!important`). Walking up to <body> and taking the outermost positioned
// ancestor with a numeric z-index finds the value that wins in either variant.
function surfaceZIndex(element: HTMLElement): string | null {
  let zIndex: string | null = null;
  const { body } = element.ownerDocument;
  for (
    let node = element.parentElement;
    node !== null && node !== body;
    node = node.parentElement
  ) {
    const { position, zIndex: candidate } = getComputedStyle(node);
    if (POSITIONED.has(position) && candidate !== "" && candidate !== "auto") zIndex = candidate;
  }
  return zIndex;
}

// Keeps the latest value of a prop reachable from callbacks that must stay
// referentially stable (they are handed to imperative listeners and a context).
function useLatestRef<T>(value: T): React.RefObject<T> {
  const ref = React.useRef(value);
  React.useLayoutEffect(() => {
    ref.current = value;
  });
  return ref;
}

function shallowEqualArrays(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}
export function defaultReorderAnnouncement({ label, to, total }: ReorderDetail): string {
  return `${label} moved to position ${to + 1} of ${total}`;
}

/** Describes a completed reorder: which item moved and where. */
export interface ReorderDetail {
  /** `value` of the item that moved. */
  value: string;
  /** Plain-text name of the item that moved. */
  label: string;
  /** Index the item moved from. */
  from: number;
  /** Index the item now occupies. */
  to: number;
  /** Number of items in the group. */
  total: number;
}

export type RegisteredReorderItem = { element: HTMLElement; label: string };

// Everything a drag needs between pointer events. It lives in a ref rather
// than state: pointer moves mutate it and write the ghost's transform directly,
// and only a lift, a drop-index change or the drop itself reach React.
export type ReorderDrag = {
  value: string;
  pointerId: number;
  element: HTMLElement;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  lifted: boolean;
  dropIndex: number;
  // Geometry captured once at lift. Rows never move during a drag — the source
  // row stays in flow, dimmed — so the only thing that shifts them is the
  // scroll container, tracked by comparing its scrollTop with the value here.
  /** Row vertical centres in viewport coordinates at measure time. */
  midpoints: number[];
  /** Row top edges plus the last row's bottom, relative to the group. */
  edges: number[];
  scrollTopAtMeasure: number;
  containerRect: DOMRect | null;
};

export type ReorderLifted = { value: string; width: number; zIndex: string };

export type ReorderActions = {
  registerItem: (value: string, item: RegisteredReorderItem | null) => void;
  registerGhost: (element: HTMLDivElement | null) => void;
  /** Returns `false` when another pointer already owns a drag. */
  startDrag: (value: string, event: React.PointerEvent, element: HTMLElement) => boolean;
  updateDrag: (event: React.PointerEvent) => void;
  endDrag: (pointerId: number, commit: boolean) => void;
  moveItem: (value: string, delta: number) => void;
  instructionsId: string;
};

interface UseReorderDragOptions {
  /** Item values in their current order, one per registered row. */
  values: string[];
  /** Called after a drop or a keyboard move with the new order and what moved. */
  onReorder: (values: string[], detail: ReorderDetail) => void;
  /** Builds the text announced to screen readers after a move. */
  getAnnouncement: (detail: ReorderDetail) => string;
}

/**
 * The drag-to-reorder engine behind `DropdownMenuReorderGroup`, for any list of rows. Rows register
 * their element through `actions.registerItem` and forward their pointer events to
 * `startDrag` / `updateDrag` / `endDrag`. A lifted row's floating copy registers through
 * `registerGhost` and is moved with a transform, so pointer moves don't re-render. The list
 * edge-scrolls while dragging, Escape cancels, and the order only changes on release.
 * Put `groupRef` on a `relative` element around the rows: `indicatorTop` is relative to it.
 */
export function useReorderDrag({ values, onReorder, getAnnouncement }: UseReorderDragOptions) {
  const groupRef = React.useRef<HTMLDivElement | null>(null);
  const instructionsId = React.useId();
  const itemsRef = React.useRef(new Map<string, RegisteredReorderItem>());
  const dragRef = React.useRef<ReorderDrag | null>(null);
  const ghostRef = React.useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = React.useRef<HTMLElement | null>(null);
  const lastPointerRef = React.useRef<{ x: number; y: number } | null>(null);
  const autoScrollFrameRef = React.useRef<number | null>(null);
  const dragDisposersRef = React.useRef<Array<() => void>>([]);
  const valuesRef = useLatestRef(values);
  const onReorderRef = useLatestRef(onReorder);
  const getAnnouncementRef = useLatestRef(getAnnouncement);
  const [lifted, setLifted] = React.useState<ReorderLifted | null>(null);
  const [dropIndex, setDropIndex] = React.useState(-1);
  const [announcement, setAnnouncement] = React.useState("");

  const registerItem = React.useCallback((value: string, item: RegisteredReorderItem | null) => {
    if (item === null) {
      itemsRef.current.delete(value);
    } else {
      itemsRef.current.set(value, item);
    }
  }, []);

  const positionGhost = React.useCallback(() => {
    const drag = dragRef.current;
    const ghost = ghostRef.current;
    const pointer = lastPointerRef.current;
    if (drag === null || ghost === null || pointer === null) return;
    // A transform, not left/top: it moves the ghost on the compositor
    // without invalidating layout, so nothing forces a reflow per move.
    ghost.style.transform = `translate3d(${pointer.x - drag.offsetX}px, ${pointer.y - drag.offsetY}px, 0)`;
  }, []);

  const registerGhost = React.useCallback(
    (element: HTMLDivElement | null) => {
      ghostRef.current = element;
      // The ghost mounts in the commit after the lift; place it straight away
      // rather than waiting for the next pointer move.
      if (element !== null) positionGhost();
    },
    [positionGhost],
  );

  // Reads every row rect once, in a single batch with no writes in between,
  // so it costs one layout flush per lift instead of one per pointer move.
  const measure = React.useCallback(
    (drag: ReorderDrag) => {
      const group = groupRef.current;
      if (group === null) return;
      const groupTop = group.getBoundingClientRect().top;
      const midpoints: number[] = [];
      const edges: number[] = [];
      let bottom = groupTop;
      for (const value of valuesRef.current) {
        const rect = itemsRef.current.get(value)?.element.getBoundingClientRect();
        if (rect === undefined) {
          midpoints.push(bottom);
          edges.push(bottom - groupTop);
          continue;
        }
        midpoints.push(rect.top + rect.height / 2);
        edges.push(rect.top - groupTop);
        bottom = rect.bottom;
      }
      edges.push(bottom - groupTop);
      drag.midpoints = midpoints;
      drag.edges = edges;
      const container = scrollContainerRef.current;
      drag.scrollTopAtMeasure = container?.scrollTop ?? 0;
      drag.containerRect = container?.getBoundingClientRect() ?? null;
    },
    [valuesRef],
  );

  // Rows only move when the container scrolls, so a pointer position in
  // measure-time coordinates is the live one shifted by the scroll delta.
  const computeDropIndex = React.useCallback((drag: ReorderDrag, clientY: number) => {
    const container = scrollContainerRef.current;
    const y = clientY + (container === null ? 0 : container.scrollTop - drag.scrollTopAtMeasure);
    let index = 0;
    for (const midpoint of drag.midpoints) {
      if (midpoint >= y) break;
      index += 1;
    }
    return index;
  }, []);

  const refreshDropIndex = React.useCallback(
    (drag: ReorderDrag, clientY: number) => {
      const next = computeDropIndex(drag, clientY);
      if (next === drag.dropIndex) return;
      drag.dropIndex = next;
      setDropIndex(next);
    },
    [computeDropIndex],
  );

  const stopAutoScroll = React.useCallback(() => {
    if (autoScrollFrameRef.current === null) return;
    cancelAnimationFrame(autoScrollFrameRef.current);
    autoScrollFrameRef.current = null;
  }, []);

  // Runs a frame loop only while the pointer sits in an edge zone of a
  // scrollable container; each frame scrolls one step and the container's
  // scroll event (below) moves the drop target. The loop ends by itself when
  // the pointer leaves the zone or the container runs out of scroll range.
  const updateAutoScroll = React.useCallback(() => {
    const drag = dragRef.current;
    const container = scrollContainerRef.current;
    const pointer = lastPointerRef.current;
    if (
      drag === null ||
      !drag.lifted ||
      container === null ||
      drag.containerRect === null ||
      pointer === null ||
      edgeOvershoot(drag.containerRect, pointer.y) === 0
    ) {
      stopAutoScroll();
      return;
    }
    if (autoScrollFrameRef.current !== null) return;
    const step = () => {
      autoScrollFrameRef.current = null;
      const current = dragRef.current;
      const latest = lastPointerRef.current;
      if (
        current === null ||
        !current.lifted ||
        current.containerRect === null ||
        latest === null
      ) {
        return;
      }
      const overshoot = edgeOvershoot(current.containerRect, latest.y);
      if (overshoot === 0) return;
      const amount = Math.min(Math.ceil(Math.abs(overshoot) / 4), REORDER_AUTOSCROLL_MAX_STEP_PX);
      const before = container.scrollTop;
      container.scrollTop = before + (overshoot < 0 ? -amount : amount);
      // At the end of the scroll range there is nothing more to do until the
      // pointer moves again.
      if (container.scrollTop === before) return;
      autoScrollFrameRef.current = requestAnimationFrame(step);
    };
    autoScrollFrameRef.current = requestAnimationFrame(step);
  }, [stopAutoScroll]);

  const clearDrag = React.useCallback(() => {
    stopAutoScroll();
    for (const dispose of dragDisposersRef.current) dispose();
    dragDisposersRef.current = [];
    const drag = dragRef.current;
    dragRef.current = null;
    lastPointerRef.current = null;
    scrollContainerRef.current = null;
    if (drag?.lifted) {
      setLifted(null);
      setDropIndex(-1);
    }
  }, [stopAutoScroll]);

  const applyReorder = React.useCallback(
    (value: string, from: number, to: number) => {
      const next = [...valuesRef.current];
      next.splice(from, 1);
      next.splice(to, 0, value);
      const detail: ReorderDetail = {
        value,
        label: itemsRef.current.get(value)?.label ?? value,
        from,
        to,
        total: next.length,
      };
      onReorderRef.current(next, detail);
      setAnnouncement(getAnnouncementRef.current(detail));
    },
    [valuesRef, onReorderRef, getAnnouncementRef],
  );

  const endDrag = React.useCallback(
    (pointerId: number, commit: boolean) => {
      const drag = dragRef.current;
      if (drag === null || pointerId !== drag.pointerId) return;
      clearDrag();
      if (!commit || !drag.lifted) return;
      const current = valuesRef.current;
      const from = current.indexOf(drag.value);
      if (from === -1) return;
      const to = Math.max(
        0,
        Math.min(drag.dropIndex > from ? drag.dropIndex - 1 : drag.dropIndex, current.length - 1),
      );
      if (to === from) return;
      applyReorder(drag.value, from, to);
    },
    [clearDrag, applyReorder, valuesRef],
  );

  const startDrag = React.useCallback(
    (value: string, event: React.PointerEvent, element: HTMLElement) => {
      // One drag at a time: a second finger cannot hijack the first.
      if (dragRef.current !== null || groupRef.current === null) return false;
      dragRef.current = {
        value,
        pointerId: event.pointerId,
        element,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: 0,
        offsetY: 0,
        lifted: false,
        dropIndex: -1,
        midpoints: [],
        edges: [],
        scrollTopAtMeasure: 0,
        containerRect: null,
      };
      lastPointerRef.current = { x: event.clientX, y: event.clientY };

      const view = element.ownerDocument.defaultView ?? window;
      // The row's own pointer handlers end the drag in the normal case. These
      // catch the pointer the row never sees again — the row unmounting
      // mid-drag (a list refetch) or its capture being lost — so a drag can't
      // be left half-finished with its listeners still attached.
      const onPointerUp = (pointerEvent: PointerEvent) => endDrag(pointerEvent.pointerId, true);
      const onPointerCancel = (pointerEvent: PointerEvent) =>
        endDrag(pointerEvent.pointerId, false);
      const onKeyDown = (keyEvent: KeyboardEvent) => {
        // Before the lift a press is still just a press: Escape must keep
        // closing the menu as usual.
        if (keyEvent.key !== "Escape" || dragRef.current?.lifted !== true) return;
        // Swallow it entirely so Radix's dismissable layer doesn't also close
        // the whole menu — Escape mid-drag only cancels the drag.
        keyEvent.preventDefault();
        keyEvent.stopPropagation();
        clearDrag();
      };
      view.addEventListener("pointerup", onPointerUp);
      view.addEventListener("pointercancel", onPointerCancel);
      view.addEventListener("keydown", onKeyDown, true);
      dragDisposersRef.current.push(() => {
        view.removeEventListener("pointerup", onPointerUp);
        view.removeEventListener("pointercancel", onPointerCancel);
        view.removeEventListener("keydown", onKeyDown, true);
      });
      return true;
    },
    [endDrag, clearDrag],
  );

  const lift = React.useCallback(
    (drag: ReorderDrag, pointer: { x: number; y: number }) => {
      const { element } = drag;
      const rect = element.getBoundingClientRect();
      drag.offsetX = drag.startX - rect.left;
      drag.offsetY = drag.startY - rect.top;

      const container = findScrollableAncestor(element);
      scrollContainerRef.current = container;
      if (container !== null) {
        // Covers both edge auto-scroll and the user wheel-scrolling mid-drag:
        // the pointer may not move again, so pointermove alone can't keep the
        // drop target honest.
        const onScroll = () => {
          const current = dragRef.current;
          const latest = lastPointerRef.current;
          if (current === null || !current.lifted || latest === null) return;
          refreshDropIndex(current, latest.y);
        };
        container.addEventListener("scroll", onScroll, { passive: true });
        dragDisposersRef.current.push(() => container.removeEventListener("scroll", onScroll));
      }

      measure(drag);
      drag.lifted = true;
      drag.dropIndex = computeDropIndex(drag, pointer.y);

      // The ghost is portalled to <body>, outside the menu's stacking context,
      // so it inherits none of the menu's z-index. Match the z the surface it
      // lifted from actually paints at — being appended later in the DOM keeps
      // the ghost above at equal z.
      setLifted({
        value: drag.value,
        width: rect.width,
        zIndex: surfaceZIndex(element) ?? "var(--fanvue-ui-portal-z-index, 50)",
      });
      setDropIndex(drag.dropIndex);
    },
    [measure, computeDropIndex, refreshDropIndex],
  );

  const updateDrag = React.useCallback(
    (event: React.PointerEvent) => {
      const drag = dragRef.current;
      if (drag === null || event.pointerId !== drag.pointerId) return;
      const pointer = { x: event.clientX, y: event.clientY };
      lastPointerRef.current = pointer;
      if (!drag.lifted) {
        if (
          Math.hypot(pointer.x - drag.startX, pointer.y - drag.startY) <= REORDER_LIFT_THRESHOLD_PX
        ) {
          return;
        }
        lift(drag, pointer);
      }
      positionGhost();
      refreshDropIndex(drag, pointer.y);
      updateAutoScroll();
    },
    [lift, positionGhost, refreshDropIndex, updateAutoScroll],
  );

  const moveItem = React.useCallback(
    (value: string, delta: number) => {
      const current = valuesRef.current;
      const from = current.indexOf(value);
      const to = from + delta;
      if (from === -1 || to < 0 || to >= current.length) return;
      applyReorder(value, from, to);
    },
    [applyReorder, valuesRef],
  );

  // Never leave listeners or a frame loop behind when the group goes away
  // mid-drag (the menu closing, for instance).
  React.useEffect(() => clearDrag, [clearDrag]);

  // The list changed under a drag: drop the drag if its row is gone, else
  // re-measure so the indicator tracks the rows' new positions.
  const previousValuesRef = React.useRef(values);
  React.useLayoutEffect(() => {
    if (shallowEqualArrays(previousValuesRef.current, values)) return;
    previousValuesRef.current = values;
    const drag = dragRef.current;
    if (drag === null) return;
    if (!values.includes(drag.value)) {
      clearDrag();
      return;
    }
    if (!drag.lifted) return;
    measure(drag);
    const pointer = lastPointerRef.current;
    if (pointer !== null) refreshDropIndex(drag, pointer.y);
  }, [values, clearDrag, measure, refreshDropIndex]);

  const actions = React.useMemo<ReorderActions>(
    () => ({
      registerItem,
      registerGhost,
      startDrag,
      updateDrag,
      endDrag,
      moveItem,
      instructionsId,
    }),
    [registerItem, registerGhost, startDrag, updateDrag, endDrag, moveItem, instructionsId],
  );

  const drag = dragRef.current;
  const liftedFrom = lifted === null ? -1 : values.indexOf(lifted.value);
  const indicatorTop =
    lifted !== null &&
    drag !== null &&
    dropIndex !== -1 &&
    dropIndex !== liftedFrom &&
    dropIndex !== liftedFrom + 1
      ? drag.edges[dropIndex]
      : undefined;

  return { groupRef, actions, lifted, indicatorTop, announcement };
}
