import { describe, expect, it } from "vitest";
import { placeValue } from "./placeValue";

describe("placeValue", () => {
  it("puts the value before the row it was dropped above", () => {
    expect(placeValue(["a", "b", "c", "d"], "a", "c", "d")).toEqual(["b", "a", "c", "d"]);
  });

  it("puts the value after the row before it when nothing follows", () => {
    expect(placeValue(["a", "b", "c", "d"], "a", undefined, "c")).toEqual(["b", "c", "a", "d"]);
  });

  it("keeps hidden values in place around the move", () => {
    expect(placeValue(["a", "hidden", "b", "c"], "c", "b", "c")).toEqual(["a", "hidden", "c", "b"]);
  });

  it("returns the order unchanged when there is nothing to anchor to", () => {
    expect(placeValue(["a"], "a", undefined, undefined)).toEqual(["a"]);
  });
});
