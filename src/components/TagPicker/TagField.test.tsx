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
    render(<TagField tags={[]} label="Tags" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveTextContent("Add tags");
  });

  it("takes a custom placeholder", () => {
    render(<TagField tags={[]} label="Tags" placeholder="Ajouter" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveTextContent("Ajouter");
  });

  it("shows tags with their emoji and without a remove button", () => {
    render(<TagField tags={TAGS} label="Tags" />);
    const field = screen.getByRole("button", { name: "Tags: Whale, Top spender" });
    expect(field).toHaveTextContent("🐳Whale");
    expect(field).toHaveTextContent("💎Top spender");
    expect(field).not.toHaveTextContent("Add tags");
    expect(within(field).queryByRole("button")).not.toBeInTheDocument();
  });

  it("names the field by its label and the picked tags", () => {
    render(<TagField tags={TAGS} label="Tags" />);
    expect(screen.getByRole("button")).toHaveAccessibleName("Tags: Whale, Top spender");
  });

  it("lets the consumer format the composed name", () => {
    render(
      <TagField
        tags={TAGS}
        label="Tags"
        formatAccessibleName={(label, tags) =>
          `${label} (${tags.length}) ${tags.map((tag) => tag.label).join(" / ")}`
        }
      />,
    );
    expect(screen.getByRole("button")).toHaveAccessibleName("Tags (2) Whale / Top spender");
  });

  it("names an empty field by its label alone", () => {
    render(<TagField tags={[]} label="Tags" />);
    expect(screen.getByRole("button")).toHaveAccessibleName("Tags");
  });

  it("lets an aria-label replace the composed name", () => {
    render(<TagField tags={TAGS} label="Tags" aria-label="Fan tags" />);
    expect(screen.getByRole("button")).toHaveAccessibleName("Fan tags");
  });

  it("is a plain button by default", () => {
    render(<TagField tags={[]} label="Tags" />);
    expect(screen.getByRole("button", { name: "Tags" })).toHaveAttribute("type", "button");
  });

  it("forwards ref", () => {
    const ref = vi.fn();
    render(<TagField ref={ref} tags={[]} label="Tags" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<TagField tags={TAGS} label="Tags" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
