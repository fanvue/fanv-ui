import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { TagField, type TagPickerOption } from "./TagField";

const TAGS: TagPickerOption[] = [
  { value: "whale", label: "Whale", emoji: "🐳", colour: "blue" },
  { value: "top", label: "Top spender", emoji: "💎", colour: "purple" },
];

describe("TagField", () => {
  it("shows the placeholder when there are no tags", () => {
    render(<TagField tags={[]} aria-label="Tags" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveTextContent("Add tags");
  });

  it("takes a custom placeholder", () => {
    render(<TagField tags={[]} aria-label="Tags" placeholder="Ajouter" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveTextContent("Ajouter");
  });

  it("shows tags with their emoji and without a remove button", () => {
    render(<TagField tags={TAGS} aria-label="Tags" />);
    const field = screen.getByRole("button", { name: "Tags" });
    expect(field).toHaveTextContent("🐳Whale");
    expect(field).toHaveTextContent("💎Top spender");
    expect(field).not.toHaveTextContent("Add tags");
    expect(within(field).queryByRole("button")).not.toBeInTheDocument();
  });

  it("is a plain button by default", () => {
    render(<TagField tags={[]} aria-label="Tags" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveAttribute("type", "button");
  });

  it("forwards ref", () => {
    const ref = vi.fn();
    render(<TagField ref={ref} tags={[]} aria-label="Tags" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<TagField tags={TAGS} aria-label="Tags" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
