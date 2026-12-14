import * as React from "react";
import { cn } from "../../utils/cn";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { AddIcon } from "../Icons/AddIcon";
import { EditIcon } from "../Icons/EditIcon";
import { UserDisplayName } from "../UserDisplayName/UserDisplayName";
import { UserHandle } from "../UserHandle/UserHandle";

export interface ProfileHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Creator display name. */
  name: React.ReactNode;
  /** Handle shown under the name, without the `@` (e.g. `"jane_doe"`). Rendered with {@link UserHandle}. */
  handle?: React.ReactNode;
  /** Profile picture URL. Omit to show the empty "add" state. */
  avatarSrc?: string;
  /** Alt text for the profile picture. @default "" */
  avatarAlt?: string;
  /** Banner image URL, shown at the 3.56:1 banner ratio. Omit to show the empty "add" state. */
  bannerSrc?: string;
  /** Called when the profile picture is pressed. When set, the picture becomes a button with an edit badge. */
  onEditAvatar?: React.MouseEventHandler<HTMLButtonElement>;
  /** Called when the banner action is pressed. When set, the banner shows an add or edit action. */
  onEditBanner?: React.MouseEventHandler<HTMLButtonElement>;
  /** Accessible name of the profile picture button. @default "Add profile picture" when empty, else "Edit profile picture" */
  avatarLabel?: string;
  /** Label of the banner action. @default "Add banner" when empty, else "Edit banner" */
  bannerLabel?: string;
}

const DASH = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeDasharray: "8 8",
} as const;

function Banner({
  bannerSrc,
  onEditBanner,
  bannerLabel,
}: Pick<ProfileHeaderProps, "bannerSrc" | "onEditBanner" | "bannerLabel">) {
  return (
    <div
      data-testid="profile-header-banner"
      className={cn(
        "relative -mb-7.5 aspect-356/100 w-full overflow-hidden rounded-t-md",
        !bannerSrc && "bg-surface-primary text-border-strong",
      )}
    >
      {bannerSrc ? (
        <img src={bannerSrc} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <svg aria-hidden="true" className="absolute inset-0 size-full">
          <rect width="100%" height="200%" rx="16" {...DASH} />
          <line y1="100%" x2="100%" y2="100%" {...DASH} />
        </svg>
      )}
      {onEditBanner && !bannerSrc ? (
        <Button
          variant="secondary"
          size="24"
          leftIcon={<AddIcon size={16} />}
          onClick={onEditBanner}
          className="absolute top-3.25 right-3.25"
        >
          {bannerLabel ?? "Add banner"}
        </Button>
      ) : null}
      {onEditBanner && bannerSrc ? (
        <button
          type="button"
          onClick={onEditBanner}
          className="typography-description-12px-semibold absolute top-2 right-2 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--primitives-color-blackalpha-700)] px-2.5 text-content-always-white backdrop-blur-xs focus-visible:shadow-focus-ring focus-visible:outline-none"
        >
          {bannerLabel ?? "Edit banner"}
          <EditIcon size={16} aria-hidden className="size-3" />
        </button>
      ) : null}
    </div>
  );
}

type AvatarSlotProps = Pick<
  ProfileHeaderProps,
  "avatarSrc" | "avatarAlt" | "onEditAvatar" | "avatarLabel"
>;

function AvatarSlot({ avatarSrc, avatarAlt = "", onEditAvatar, avatarLabel }: AvatarSlotProps) {
  const picture = avatarSrc ? (
    <Avatar src={avatarSrc} alt={avatarAlt} size={88} className="size-20" />
  ) : (
    <span className="relative flex size-full items-center justify-center overflow-hidden rounded-full bg-surface-primary text-content-primary">
      {onEditAvatar ? <AddIcon size={32} aria-hidden /> : null}
      <svg aria-hidden="true" className="absolute inset-0 size-full text-border-strong">
        <rect width="100%" height="100%" rx="50%" pathLength="256" {...DASH} />
      </svg>
    </span>
  );

  if (!onEditAvatar) {
    return <div className="size-20 shrink-0">{picture}</div>;
  }

  return (
    <button
      type="button"
      aria-label={avatarLabel ?? (avatarSrc ? "Edit profile picture" : "Add profile picture")}
      onClick={onEditAvatar}
      className="group relative size-20 shrink-0 cursor-pointer rounded-full focus-visible:outline-none"
    >
      {picture}
      <span className="pointer-events-none absolute inset-0 rounded-full group-focus-visible:shadow-focus-ring" />
      {avatarSrc ? (
        <span
          data-testid="profile-header-edit-badge"
          className="absolute top-13.5 left-13.5 flex size-7 items-center justify-center rounded-full bg-buttons-always-white-default text-content-always-black"
        >
          <EditIcon size={16} aria-hidden />
        </span>
      ) : null}
    </button>
  );
}

/**
 * The creator profile header: a full-width banner, a round profile picture
 * overlapping its bottom edge, and the name and handle beside it.
 *
 * Pass `onEditAvatar` and `onEditBanner` to make it editable. An empty picture
 * or banner then shows its dashed "add" state, and a filled one shows an edit
 * badge or edit action.
 *
 * @example
 * ```tsx
 * <ProfileHeader
 *   name="Jane Doe"
 *   handle="jane_doe"
 *   avatarSrc="/avatar.jpg"
 *   bannerSrc="/banner.jpg"
 *   onEditAvatar={openPicturePicker}
 *   onEditBanner={openBannerPicker}
 * />
 * ```
 */
export const ProfileHeader = React.forwardRef<HTMLDivElement, ProfileHeaderProps>(
  (
    {
      className,
      name,
      handle,
      avatarSrc,
      avatarAlt,
      bannerSrc,
      onEditAvatar,
      onEditBanner,
      avatarLabel,
      bannerLabel,
      ...props
    },
    ref,
  ) => {
    return (
      <div ref={ref} className={cn("flex w-full flex-col", className)} {...props}>
        <Banner bannerSrc={bannerSrc} onEditBanner={onEditBanner} bannerLabel={bannerLabel} />
        <div className="relative flex items-end gap-4 pl-4">
          <AvatarSlot
            avatarSrc={avatarSrc}
            avatarAlt={avatarAlt}
            onEditAvatar={onEditAvatar}
            avatarLabel={avatarLabel}
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <UserDisplayName
              component="p"
              className="typography-body-default-16px-semibold m-0 text-content-primary"
            >
              {name}
            </UserDisplayName>
            {handle ? <UserHandle>{handle}</UserHandle> : null}
          </div>
        </div>
      </div>
    );
  },
);

ProfileHeader.displayName = "ProfileHeader";
