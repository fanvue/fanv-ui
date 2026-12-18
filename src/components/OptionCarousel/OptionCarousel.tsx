import * as React from "react";
import { cn } from "@/utils/cn";

export interface OptionCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Prefix of the counter title, e.g. `"Gym set"`. Also names the carousel region for assistive technology. */
  title: string;
  /** The slides, one child per slide. */
  children: React.ReactNode;
  /** Width of each slide as a CSS length; a number is read as pixels. Use `cqw` to size against the carousel, e.g. `"calc(100cqw - 64px)"`. @default 240 */
  slideWidth?: string | number;
  /** Corner radius token each slide is clipped to. @default "lg" */
  slideRadius?: "md" | "lg";
  /** Zero-based slide centred on mount, clamped to the slide count. @default 0 */
  defaultIndex?: number;
  /** Called with the zero-based index whenever a different slide becomes centred. */
  onIndexChange?: (index: number) => void;
  /** Formats the counter after the title and each slide's label. `current` is one-based. @default (current, total) => `${current} of ${total}` */
  formatCounter?: (current: number, total: number) => string;
  /** Joins the title and the counter into the visible, announced line. @default (title, counter) => `${title} · ${counter}` */
  formatTitle?: (title: string, counter: string) => string;
  /** Translated `aria-roledescription` words for the region and each slide. @default { carousel: "carousel", slide: "slide" } */
  roleDescriptions?: { carousel: string; slide: string };
}

const defaultFormatCounter = (current: number, total: number) => `${current} of ${total}`;

const defaultFormatTitle = (title: string, counter: string) => `${title} · ${counter}`;

const clampIndex = (index: number, total: number) => Math.max(0, Math.min(index, total - 1));

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/**
 * A swipeable row of options that snaps one slide to the centre, with a live counter title and
 * decorative pager dots. With the row focused, ArrowLeft/ArrowRight step and Home/End jump.
 *
 * @example
 * ```tsx
 * <OptionCarousel title="Gym set" onIndexChange={setIndex}>
 *   <img src="/one.jpg" alt="Option one" className="size-60 object-cover" />
 *   <img src="/two.jpg" alt="Option two" className="size-60 object-cover" />
 * </OptionCarousel>
 * ```
 */
export const OptionCarousel = React.forwardRef<HTMLElement, OptionCarouselProps>(
  (
    {
      title,
      children,
      slideWidth = 240,
      slideRadius = "lg",
      defaultIndex = 0,
      onIndexChange,
      formatCounter = defaultFormatCounter,
      formatTitle = defaultFormatTitle,
      roleDescriptions = { carousel: "carousel", slide: "slide" },
      className,
      ...props
    },
    ref,
  ) => {
    const slides = React.Children.toArray(children);
    const total = slides.length;
    const scrollerRef = React.useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = React.useState(() => clampIndex(defaultIndex, total));
    const active = clampIndex(activeIndex, total);

    const scrollToIndex = React.useCallback((index: number, behavior: ScrollBehavior) => {
      const scroller = scrollerRef.current;
      const slide = scroller?.children[index] as HTMLElement | undefined;
      if (!scroller || !slide) return;
      scroller.scrollTo?.({
        left: slide.offsetLeft - (scroller.clientWidth - slide.offsetWidth) / 2,
        behavior,
      });
    }, []);

    const initialIndex = React.useRef(active);
    React.useLayoutEffect(() => {
      scrollToIndex(initialIndex.current, "auto");
    }, [scrollToIndex]);

    const handleScroll = () => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const centre = scroller.scrollLeft + scroller.clientWidth / 2;
      const distances = Array.from(scroller.children as HTMLCollectionOf<HTMLElement>).map(
        (slide) => Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - centre),
      );
      const nearest = distances.indexOf(Math.min(...distances));
      if (nearest === active) return;
      setActiveIndex(nearest);
      onIndexChange?.(nearest);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const targets: Partial<Record<string, number>> = {
        ArrowLeft: active - 1,
        ArrowRight: active + 1,
        Home: 0,
        End: total - 1,
      };
      const target = targets[event.key];
      if (target === undefined || event.target !== event.currentTarget) return;
      event.preventDefault();
      scrollToIndex(clampIndex(target, total), scrollBehavior());
    };

    const width = typeof slideWidth === "number" ? `${slideWidth}px` : slideWidth;

    return (
      <section
        ref={ref}
        aria-roledescription={roleDescriptions.carousel}
        aria-label={title}
        className={cn("@container flex w-full flex-col items-center gap-3", className)}
        {...props}
      >
        <p
          aria-live="polite"
          className="typography-body-small-14px-regular text-center text-content-primary"
        >
          {formatTitle(title, formatCounter(active + 1, total))}
        </p>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: the scroll container takes focus so arrow keys and Home/End can move between slides */}
        <div
          ref={scrollerRef}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable for keyboard users
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          style={
            {
              "--option-carousel-slide-width": width,
              paddingInline: "calc(50% - var(--option-carousel-slide-width) / 2)",
            } as React.CSSProperties
          }
          className="group/carousel relative flex w-full snap-x snap-mandatory items-center gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
        >
          {React.Children.map(slides, (slide, index) => (
            // biome-ignore lint/a11y/useSemanticElements: <fieldset> carries form semantics; the WAI-ARIA carousel pattern names each slide with role="group"
            <div
              role="group"
              aria-roledescription={roleDescriptions.slide}
              aria-label={formatCounter(index + 1, total)}
              aria-current={index === active || undefined}
              data-state={index === active ? "active" : "inactive"}
              className="w-(--option-carousel-slide-width) shrink-0 snap-center"
            >
              <div
                className={cn(
                  "relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] motion-safe:transition-[scale,opacity] motion-safe:duration-200",
                  slideRadius === "md" ? "rounded-md" : "rounded-lg",
                  index === active && "group-focus-visible/carousel:after:shadow-focus-ring",
                  index < active && "origin-right scale-[0.85] opacity-50",
                  index > active && "origin-left scale-[0.85] opacity-50",
                )}
              >
                {slide}
              </div>
            </div>
          ))}
        </div>
        {total > 1 && (
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {React.Children.map(slides, (_, index) => (
              <span
                data-state={index === active ? "active" : "inactive"}
                className={cn(
                  "size-1.5 rounded-full",
                  index === active ? "bg-content-primary" : "bg-neutral-alphas-300",
                )}
              />
            ))}
          </div>
        )}
      </section>
    );
  },
);

OptionCarousel.displayName = "OptionCarousel";
