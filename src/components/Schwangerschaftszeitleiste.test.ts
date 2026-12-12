import { expect, test } from "vite-plus/test";
import { KINDS, clampStage, fill, radiusOf } from "./Schwangerschaftszeitleiste.ts";

test("the comparison picture grows from stage to stage", () => {
  for (let i = 1; i < KINDS.length; i++) {
    expect(radiusOf(KINDS[i]!)).toBeGreaterThan(radiusOf(KINDS[i - 1]!));
  }
});

test("a stage outside the list is kept inside it", () => {
  expect(clampStage(-3, 6)).toBe(0);
  expect(clampStage(99, 6)).toBe(5);
  expect(clampStage(2.4, 6)).toBe(2);
  expect(clampStage(Number.NaN, 6)).toBe(0);
  expect(clampStage(4, 0)).toBe(0);
});

test("fill replaces the names it knows and leaves the others", () => {
  expect(fill("{woche}. Woche", { woche: 12 })).toBe("12. Woche");
  expect(fill("{x}", {})).toBe("{x}");
});
