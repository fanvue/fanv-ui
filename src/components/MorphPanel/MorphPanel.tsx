import * as React from "react";
import { cn } from "../../utils/cn";
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_MS = 300;
/** How long the outgoing view takes to fade out. */
const EXIT_MS = 90;
/** The incoming view's fade, which starts as the outgoing one is nearly gone. */
const ENTER_MS = 220;
const ENTER_DELAY_MS = 60;
/** How far the incoming view nudges in from the side it comes from. */
const ENTER_SHIFT_PX = 8;
/** How long after a step change a late size change, such as loaded data, still eases. */
const FOLLOW_MS = 1000;

/**
 * Attributes removed from the outgoing view's copy so nothing can mistake it for the live view:
 * lookups by id, form name or test hook only ever find the live view, and a copied control can
 * neither join nor block a surrounding form's submit.
 */
const COPY_STRIPPED_ATTRIBUTES = [
  "id",
  "name",
  "for",
  "data-testid",
  "data-id",
  "form",
  "required",
  "pattern",
  "aria-labelledby",
  "aria-describedby",
];

/** Marks a part of a view, such as a dialog header, that stays still while the rest moves. */
const STATIC_SELECTOR = "[data-morph-static]";

type MorphDirection = "forward" | "back";

const HEADING_SELECTOR = "h1, h2, h3, h4, h5, h6, [role='heading']";

function moveFocusToHeading(panel: HTMLElement) {
  const active = document.activeElement;
  const focusLost =
    !active || active === document.body || !active.isConnected || active.contains(panel);
  if (!focusLost && !panel.contains(active)) return;
  const heading = panel.querySelector<HTMLElement>(HEADING_SELECTOR);
  if (!heading || heading === active) return;
  if (!heading.hasAttribute("tabindex")) {
    heading.setAttribute("tabindex", "-1");
    heading.setAttribute("data-morph-focus", "");
  }
  heading.focus({ preventScroll: true });
}

/** Hands the panel's height back to its content. */
function releaseHeight(el: HTMLElement) {
  el.style.transition = "";
  el.style.height = "";
  el.style.overflow = "";
}

function canAnimate(el: Element): el is HTMLElement {
  return typeof (el as HTMLElement).animate === "function";
}

/**
 * Fades the new view in. Its moving parts nudge in from the side they come from; a part marked
 * `data-morph-static` (a dialog header) stays put, and only its heading fades, so the frame holds
 * still and just the title changes.
 */
function playEnter(view: HTMLElement, direction: MorphDirection) {
  const shift = direction === "forward" ? ENTER_SHIFT_PX : -ENTER_SHIFT_PX;
  const timing: KeyframeAnimationOptions = {
    duration: ENTER_MS,
    delay: ENTER_DELAY_MS,
    easing: EASE,
    fill: "backwards",
  };
  for (const child of Array.from(view.children)) {
    if (!canAnimate(child)) continue;
    if (child.matches(STATIC_SELECTOR)) {
      for (const heading of child.querySelectorAll(HEADING_SELECTOR)) {
        if (canAnimate(heading)) heading.animate([{ opacity: 0 }, { opacity: 1 }], timing);
      }
      continue;
    }
    child.animate(
      [
        { opacity: 0, transform: `translateX(${shift}px)` },
        { opacity: 1, transform: "none" },
      ],
      timing,
    );
  }
}

/** A copy of the view to fade out, stripped of anything that identifies an element. */
function copyView(view: HTMLElement) {
  const copy = view.cloneNode(true) as HTMLElement;
  for (const node of [copy, ...Array.from(copy.querySelectorAll("*"))]) {
    for (const attr of COPY_STRIPPED_ATTRIBUTES) node.removeAttribute(attr);
  }
  return copy;
}

/**
 * Lays a copy of the old view over the new one and fades it out, so no frame is empty. The
 * static parts are identical in both views, so in the copy only their headings show and fade.
 */
function playExit(panel: HTMLElement, copy: HTMLElement) {
  if (!canAnimate(copy)) return;
  copy.setAttribute("aria-hidden", "true");
  copy.setAttribute("inert", "");
  Object.assign(copy.style, {
    position: "absolute",
    inset: "0 0 auto 0",
    pointerEvents: "none",
  });
  for (const part of copy.querySelectorAll<HTMLElement>(STATIC_SELECTOR)) {
    for (const child of Array.from(part.children) as HTMLElement[]) {
      if (!child.matches(HEADING_SELECTOR) && !child.querySelector(HEADING_SELECTOR)) {
        child.style.visibility = "hidden";
      }
    }
  }
  panel.appendChild(copy);
  const fade = copy.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: EXIT_MS,
    easing: "linear",
    fill: "forwards",
  });
  const remove = () => copy.remove();
  fade.addEventListener("finish", remove);
  fade.addEventListener("cancel", remove);
}

/** Props for {@link MorphPanel}. */
export interface MorphPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Which view is showing, in navigation order: a higher step is deeper. Changing it plays the
   * transition; the view's own content changing does not.
   *
   * Changing it does not remount the children: React reconciles them as usual, so content that
   * stays across steps (such as a form wrapping every step and its uncontrolled inputs) keeps its
   * state, and only the parts that differ between steps mount afresh. Give a view its own `key` to
   * reset its state on entry.
   *
   * After a change, focus moves to the first heading in the panel, so screen readers announce the
   * new view, unless focus has already gone somewhere outside the panel.
   */
  step: number;
}

/**
 * Animates a panel between views, such as the steps of a dialog or the sub-views of a sheet.
 *
 * When `step` changes, the panel morphs from its old height to the new view's height over 300ms.
 * The old view fades out quickly and the new one fades in with an 8px nudge, from the right when
 * going deeper (a higher step) or from the left when going back. A part marked `data-morph-static`,
 * such as a dialog header, holds still and only its heading crossfades. If the new view changes
 * size within a second of the step change, for example when its data loads, the panel eases to
 * the new height instead of snapping. With reduced motion the views swap instantly. The first view appears
 * without a transition, so the panel's own entrance animation plays alone. Children keep their
 * state across steps, and focus moves to the new view's heading.
 *
 * {@link DialogContent} and {@link DrawerContent} wrap their children in one when given a `step`.
 *
 * @example
 * ```tsx
 * <MorphPanel step={view === "list" ? 0 : 1}>
 *   <header data-morph-static="">
 *     <h2>{view === "list" ? "Tags" : "Edit tag"}</h2>
 *   </header>
 *   {view === "list" ? <List /> : <Details />}
 * </MorphPanel>
 * ```
 */
export const MorphPanel = React.forwardRef<HTMLDivElement, MorphPanelProps>(
  ({ step, className, children, ...props }, ref) => {
    const outer = React.useRef<HTMLDivElement>(null);
    const inner = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => outer.current as HTMLDivElement);
    const reducedMotion = usePrefersReducedMotion();
    const [nav, setNav] = React.useState<{ step: number; direction: MorphDirection | null }>({
      step,
      direction: null,
    });
    /**
     * A copy of the old view for its fade-out, taken in the render that changes `step`, while the
     * DOM still shows the old view and before React commits the new one.
     */
    const outgoing = React.useRef<HTMLElement | null>(null);
    if (!Object.is(nav.step, step)) {
      if (!reducedMotion && inner.current) outgoing.current = copyView(inner.current);
      setNav({ step, direction: step > nav.step ? "forward" : "back" });
    }
    const lastHeight = React.useRef<number | null>(null);
    const morphedStep = React.useRef(step);
    const timer = React.useRef<number | undefined>(undefined);
    const followUntil = React.useRef(0);
    const reducedMotionRef = React.useRef(reducedMotion);

    /**
     * Eases the panel from `from` to its natural height, then releases it to size itself. A morph
     * that interrupts one still running starts from the panel's live height instead. Content
     * that changed size mid-morph, such as a form whose data arrived, eases on to its height
     * rather than snapping when the panel lets go.
     *
     * Heights are layout heights (`offsetHeight`), so a transform on an ancestor, such as a
     * dialog's entrance scale, does not skew them.
     */
    const morphHeight = React.useCallback((el: HTMLDivElement, from: number) => {
      const start = timer.current === undefined ? from : el.offsetHeight;
      window.clearTimeout(timer.current);
      el.style.transition = "";
      el.style.height = "";
      const to = el.offsetHeight;
      lastHeight.current = to;
      if (Math.abs(to - start) < 1) {
        timer.current = undefined;
        el.style.overflow = "";
        return;
      }
      el.style.overflow = "hidden";
      el.style.height = `${start}px`;
      void el.offsetHeight;
      el.style.transition = `height ${DURATION_MS}ms ${EASE}`;
      el.style.height = `${to}px`;
      timer.current = window.setTimeout(() => {
        timer.current = undefined;
        releaseHeight(el);
        const settled = el.offsetHeight;
        if (Math.abs(settled - to) >= 1 && performance.now() < followUntil.current) {
          morphHeight(el, to);
        } else {
          lastHeight.current = settled;
        }
      }, DURATION_MS + 20);
    }, []);

    React.useLayoutEffect(() => {
      reducedMotionRef.current = reducedMotion;
      const el = outer.current;
      if (!el) return;
      if (morphedStep.current === step) {
        if (timer.current === undefined) lastHeight.current = el.offsetHeight;
        return;
      }
      morphedStep.current = step;
      moveFocusToHeading(el);
      const from = lastHeight.current;
      const copy = outgoing.current;
      outgoing.current = null;
      if (reducedMotion || from === null) {
        window.clearTimeout(timer.current);
        timer.current = undefined;
        releaseHeight(el);
        lastHeight.current = el.offsetHeight;
        return;
      }
      followUntil.current = performance.now() + DURATION_MS + FOLLOW_MS;
      morphHeight(el, from);
      const view = inner.current;
      if (view) playEnter(view, nav.direction ?? "forward");
      if (copy) playExit(el, copy);
    });

    React.useEffect(() => {
      const el = outer.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(() => {
        if (timer.current !== undefined) return;
        const height = el.offsetHeight;
        const from = lastHeight.current;
        if (
          from !== null &&
          Math.abs(height - from) >= 1 &&
          performance.now() < followUntil.current &&
          !reducedMotionRef.current
        ) {
          morphHeight(el, from);
          return;
        }
        lastHeight.current = height;
      });
      observer.observe(el);
      if (inner.current) observer.observe(inner.current);
      return () => {
        observer.disconnect();
        window.clearTimeout(timer.current);
        timer.current = undefined;
        releaseHeight(el);
      };
    }, [morphHeight]);

    return (
      <div
        ref={outer}
        data-morph-panel=""
        className={cn(
          "relative flex min-h-0 flex-auto flex-col [&_[data-morph-focus]]:outline-none",
          className,
        )}
        {...props}
      >
        <div
          ref={inner}
          data-direction={nav.direction ?? undefined}
          className="flex min-h-0 flex-auto flex-col"
        >
          {children}
        </div>
      </div>
    );
  },
);
MorphPanel.displayName = "MorphPanel";

/** Wraps a modal's children in a {@link MorphPanel} when it has a `step`, and leaves them as they are otherwise. */
export function withMorphPanel(step: number | undefined, children: React.ReactNode) {
  return step === undefined ? children : <MorphPanel step={step}>{children}</MorphPanel>;
}
