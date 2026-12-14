import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("handles conditional classes", () => {
    expect(cn("foo", false && "bar", "baz")).toBe("foo baz");
  });

  it("merges tailwind classes correctly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("handles undefined and null values", () => {
    expect(cn("foo", undefined, null, "bar")).toBe("foo bar");
  });

  it("treats rounded-smooth-* as a border radius, so either side overrides the other", () => {
    expect(cn("rounded-smooth-md", "rounded-none")).toBe("rounded-none");
    expect(cn("rounded-lg", "rounded-smooth-lg")).toBe("rounded-smooth-lg");
    expect(cn("rounded-smooth-md", "rounded-smooth-2xl")).toBe("rounded-smooth-2xl");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });
});
