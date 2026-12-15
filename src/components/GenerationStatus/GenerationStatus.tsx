import * as React from "react";
import { cn } from "../../utils/cn";
import { Button } from "../Button/Button";
import { DotMatrixLoader } from "../DotMatrixLoader/DotMatrixLoader";
import { AlertIcon } from "../Icons/AlertIcon";
import { WarningIcon } from "../Icons/WarningIcon";

/** Where the generation is up to. */
export type GenerationStatusState = "working" | "slow" | "failed" | "rejected";

/** Button shown under the text of a {@link GenerationStatus}. */
export interface GenerationStatusAction {
  /** Visible label of the button. */
  label: string;
  /** Called when the button is pressed. */
  onClick?: () => void;
}

/** Props for the {@link GenerationStatus} component. */
export interface GenerationStatusProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /**
   * Where the generation is up to. `"working"` and `"slow"` show an animated loader
   * and a shimmering title, `"failed"` an error icon and `"rejected"` a warning icon.
   * The error and warning icons keep their dark-mode colour in every theme.
   */
  state: GenerationStatusState;
  /** Short line saying what is happening. */
  title: React.ReactNode;
  /** Supporting text under the title. */
  description?: React.ReactNode;
  /** Button under the text, such as "Try again". Leave it out when there is nothing to do. */
  action?: GenerationStatusAction;
}

const PROGRESS = { icon: <DotMatrixLoader />, titleClass: "fv-shimmer-text" };

const STATES: Record<GenerationStatusState, { icon: React.ReactNode; titleClass: string }> = {
  working: PROGRESS,
  slow: PROGRESS,
  failed: {
    icon: <WarningIcon filled className="size-5 shrink-0 text-[var(--primitives-color-red-400)]" />,
    titleClass: "text-content-primary",
  },
  rejected: {
    icon: <AlertIcon filled className="size-5 shrink-0 text-[var(--primitives-color-amber-300)]" />,
    titleClass: "text-content-primary",
  },
};

/**
 * A chat row that shows where an AI generation is up to, styled like an assistant
 * reply rather than an alert.
 *
 * The title and description sit in a polite status region. Keep one instance mounted
 * and change its props as the generation moves on, so screen readers announce the new
 * text without focus moving.
 *
 * @example
 * ```tsx
 * <GenerationStatus
 *   state="failed"
 *   title="Couldn't create her looks"
 *   description="Something went wrong on our side. Your answers are saved."
 *   action={{ label: "Try again", onClick: retry }}
 * />
 * ```
 */
export const GenerationStatus = React.forwardRef<HTMLDivElement, GenerationStatusProps>(
  ({ state, title, description, action, className, ...props }, ref) => {
    const { icon, titleClass } = STATES[state];
    return (
      <div ref={ref} className={cn("flex w-full items-start gap-3 pl-2", className)} {...props}>
        {icon}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
          {/* biome-ignore lint/a11y/useSemanticElements: <output> is for form results; role="status" is the correct live-region pattern */}
          <div role="status" className="flex w-full flex-col items-start gap-1">
            <p className={cn("typography-body-small-14px-regular", titleClass)}>{title}</p>
            {description && (
              <p className="typography-description-12px-regular text-content-tertiary">
                {description}
              </p>
            )}
          </div>
          {action && (
            <Button type="button" variant="secondary" size="24" onClick={() => action.onClick?.()}>
              {action.label}
            </Button>
          )}
        </div>
      </div>
    );
  },
);

GenerationStatus.displayName = "GenerationStatus";
