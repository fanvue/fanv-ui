import { fireEvent, render, screen } from "@testing-library/react";
import type * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { StarIcon } from "../Icons/StarIcon";
import { StarSlashIcon } from "../Icons/StarSlashIcon";
import { FavouriteButton } from "./FavouriteButton";

describe("FavouriteButton", () => {
  const isFilled = (svg: Element | undefined) => {
    const fill = svg?.querySelectorAll("g")[1];
    if (!fill) throw new Error("Expected an icon with a fill layer");
    return fill.classList.contains("opacity-100");
  };
  /** The icon's artwork, so a test can tell which icon rendered. */
  const pathsOf = (svg: Element | null | undefined) =>
    Array.from(svg?.querySelectorAll("path") ?? [], (path) => path.getAttribute("d"));
  const artworkOf = (icon: React.ReactElement) => {
    const { container, unmount } = render(icon);
    const paths = pathsOf(container.querySelector("svg"));
    unmount();
    return paths;
  };

  it("is not pressed and shows the outline star, previewing a filled one on hover", () => {
    render(<FavouriteButton favourited={false} aria-label="Add to favourites" />);
    const button = screen.getByRole("button", { name: "Add to favourites" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    const [restIcon, hoverIcon] = button.querySelectorAll("svg");
    expect(isFilled(restIcon)).toBe(false);
    expect(restIcon).not.toHaveClass("hidden");
    expect(isFilled(hoverIcon)).toBe(true);
    expect(hoverIcon).toHaveClass("hidden");
  });

  it("is pressed and shows a filled star when favourited, previewing a filled slash on hover", () => {
    render(<FavouriteButton favourited aria-label="Remove from favourites" />);
    const button = screen.getByRole("button", { name: "Remove from favourites" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    const [restIcon, hoverIcon] = button.querySelectorAll("svg");
    expect(isFilled(restIcon)).toBe(true);
    expect(restIcon).not.toHaveClass("hidden");
    expect(isFilled(hoverIcon)).toBe(true);
    expect(hoverIcon).toHaveClass("hidden");
    expect(pathsOf(restIcon)).toEqual(artworkOf(<StarIcon filled />));
    expect(pathsOf(hoverIcon)).toEqual(artworkOf(<StarSlashIcon filled />));
  });

  it("previews only on its own hover while enabled", () => {
    render(<FavouriteButton favourited aria-label="Favourite" />);
    const button = screen.getByRole("button", { name: "Favourite" });
    expect(button).toHaveClass("group/favourite");
    const [restIcon, hoverIcon] = button.querySelectorAll("svg");
    expect(hoverIcon).toHaveClass(
      "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:block",
    );
    expect(restIcon).toHaveClass(
      "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:hidden",
    );
  });

  it("holds the new state after a pointer click until the pointer leaves", () => {
    const { rerender } = render(<FavouriteButton favourited={false} aria-label="Favourite" />);
    const button = screen.getByRole("button", { name: "Favourite" });
    fireEvent.click(button, { detail: 1 });
    rerender(<FavouriteButton favourited aria-label="Favourite" />);
    const [restIcon, hoverIcon] = button.querySelectorAll("svg");
    expect(pathsOf(restIcon)).toEqual(artworkOf(<StarIcon filled />));
    expect(restIcon).not.toHaveClass(
      "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:hidden",
    );
    expect(hoverIcon?.getAttribute("class")).not.toContain("group-hover");

    fireEvent.pointerLeave(button);
    const [, previewIcon] = button.querySelectorAll("svg");
    expect(previewIcon).toHaveClass(
      "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:block",
    );
  });

  it("keeps the preview after a keyboard click", () => {
    render(<FavouriteButton favourited={false} aria-label="Favourite" />);
    const button = screen.getByRole("button", { name: "Favourite" });
    fireEvent.click(button, { detail: 0 });
    const [, hoverIcon] = button.querySelectorAll("svg");
    expect(hoverIcon).toHaveClass(
      "[@media(hover:hover)]:group-enabled/favourite:group-hover/favourite:block",
    );
  });

  it("uses the tertiary 32px button by default and allows 40", () => {
    const { rerender } = render(<FavouriteButton favourited={false} aria-label="Favourite" />);
    expect(screen.getByRole("button")).toHaveClass("size-8");
    rerender(<FavouriteButton favourited={false} size="40" aria-label="Favourite" />);
    expect(screen.getByRole("button")).toHaveClass("size-10");
  });

  it("calls onClick and respects disabled", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <FavouriteButton favourited={false} aria-label="Favourite" onClick={onClick} />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ type: "click" }));
    rerender(
      <FavouriteButton favourited={false} aria-label="Favourite" onClick={onClick} disabled />,
    );
    expect(screen.getByRole("button")).toBeDisabled();
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("forwards its ref", () => {
    const ref = { current: null };
    render(<FavouriteButton ref={ref} favourited={false} aria-label="Favourite" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("merges a custom className with its own", () => {
    render(<FavouriteButton favourited={false} aria-label="Favourite" className="custom-class" />);
    expect(screen.getByRole("button")).toHaveClass("custom-class", "group/favourite");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <FavouriteButton favourited aria-label="Remove from favourites" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
