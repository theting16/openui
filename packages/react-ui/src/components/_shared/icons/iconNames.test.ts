import { describe, expect, it } from "vitest";
import { toKebabIconCandidates } from "./iconNames";

describe("toKebabIconCandidates", () => {
  it.each([
    ["ArrowUp10", ["arrow-up-10", "arrow-up-1-0"]],
    ["Axis3d", ["axis-3d"]],
    ["Grid2x2", ["grid-2x-2", "grid-2x2", "grid-2-x-2"]],
    ["Grid2x2Arrow3x3", ["grid-2x-2-arrow-3x-3", "grid-2x2-arrow-3x3", "grid-2-x-2-arrow-3-x-3"]],
    ["XMLParser", ["xml-parser"]],
  ])("normalizes %s", (name, expected) => {
    expect(toKebabIconCandidates(name)).toEqual(expected);
  });
});
