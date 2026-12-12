import { expect, test } from "vite-plus/test";
import {
  BLEEDING_END,
  CYCLE_DAYS,
  OVULATION_DAY,
  clampDay,
  eggPlace,
  fill,
  follicleSize,
  isBleeding,
  liningThickness,
  phaseOf,
} from "./Zykluskalender.ts";

test("every day of the cycle has one phase, in the order of the cycle", () => {
  const order = ["blutung", "aufbau", "eisprung", "vorbereitung"];
  let last = -1;
  for (let day = 1; day <= CYCLE_DAYS; day++) {
    const index = order.indexOf(phaseOf(day));
    expect(index).toBeGreaterThanOrEqual(last);
    last = index;
  }
  expect(phaseOf(1)).toBe("blutung");
  expect(phaseOf(BLEEDING_END)).toBe("blutung");
  expect(phaseOf(BLEEDING_END + 1)).toBe("aufbau");
  expect(phaseOf(OVULATION_DAY)).toBe("eisprung");
  expect(phaseOf(CYCLE_DAYS)).toBe("vorbereitung");
});

test("the lining grows after the bleeding, is thickest before the ovulation days end and loosens at the end", () => {
  for (let day = 1; day <= CYCLE_DAYS; day++) {
    const thickness = liningThickness(day);
    expect(thickness).toBeGreaterThanOrEqual(0);
    expect(thickness).toBeLessThanOrEqual(100);
  }
  expect(liningThickness(BLEEDING_END)).toBeLessThan(liningThickness(1));
  expect(liningThickness(13)).toBeGreaterThan(liningThickness(6));
  expect(liningThickness(20)).toBeGreaterThan(liningThickness(1));
  expect(liningThickness(CYCLE_DAYS)).toBeLessThan(liningThickness(26));
});

test("the egg cell matures, is released on day 14, is in the tube on day 15 and then gone", () => {
  expect(follicleSize(1)).toBeLessThan(follicleSize(10));
  expect(follicleSize(OVULATION_DAY)).toBe(100);
  expect(eggPlace(3)).toBe("ovary");
  expect(eggPlace(OVULATION_DAY)).toBe("released");
  expect(eggPlace(OVULATION_DAY + 1)).toBe("tube");
  expect(eggPlace(20)).toBe("gone");
});

test("a day outside the cycle is kept inside it", () => {
  expect(clampDay(0)).toBe(1);
  expect(clampDay(99)).toBe(CYCLE_DAYS);
  expect(clampDay(Number.NaN)).toBe(1);
  expect(clampDay(7.4)).toBe(7);
  expect(isBleeding(2)).toBe(true);
  expect(isBleeding(10)).toBe(false);
});

test("fill replaces the names it knows and leaves the others", () => {
  expect(fill("Tag {day} von {days}", { day: 3, days: 28 })).toBe("Tag 3 von 28");
  expect(fill("Tag {x}", { day: 3 })).toBe("Tag {x}");
});
