// The logic of the cycle calendar: for each day of an example cycle of 28 days, which phase it is in, how thick the
// lining of the womb is, how far the egg cell is and where it is. Pure, without Vue, so that it can be tested.
// The numbers are a schema of a cycle of 28 days with the ovulation on day 14; real cycles are often 25 to 35 days.

export type Phase = "blutung" | "aufbau" | "eisprung" | "vorbereitung";
export type EggPlace = "ovary" | "released" | "tube" | "gone";

export const CYCLE_DAYS = 28;
export const BLEEDING_END = 5;
export const OVULATION_DAY = 14;

/** Keeps a day inside the cycle, as a whole number from 1 to 28. */
export function clampDay(day: number): number {
  if (!Number.isFinite(day)) return 1;
  return Math.min(CYCLE_DAYS, Math.max(1, Math.round(day)));
}

/** The phase of a day: the bleeding, the build-up, the ovulation day and the time up to the next bleeding. */
export function phaseOf(day: number): Phase {
  const d = clampDay(day);
  if (d <= BLEEDING_END) return "blutung";
  if (d < OVULATION_DAY) return "aufbau";
  if (d === OVULATION_DAY) return "eisprung";
  return "vorbereitung";
}

/** How thick the lining of the womb is, from 0 (none) to 100 (thickest). */
export function liningThickness(day: number): number {
  const d = clampDay(day);
  if (d <= BLEEDING_END) return 40 - (d - 1) * 7; // it is shed during the bleeding: 40 down to 12
  if (d < OVULATION_DAY) return 12 + Math.round(((d - BLEEDING_END) * 58) / (OVULATION_DAY - BLEEDING_END)); // it grows
  if (d <= 26) return 80; // thick, ready for an egg cell
  return 80 - (d - 26) * 15; // the last days: it loosens (65, 50)
}

/** How far the egg cell has matured in the ovary, from 0 to 100. */
export function follicleSize(day: number): number {
  const d = clampDay(day);
  if (d >= OVULATION_DAY) return 100;
  return Math.round((d * 100) / OVULATION_DAY);
}

/** Where the egg cell is: maturing in the ovary, released on day 14, in the tube on day 15, then it dissolves. */
export function eggPlace(day: number): EggPlace {
  const d = clampDay(day);
  if (d < OVULATION_DAY) return "ovary";
  if (d === OVULATION_DAY) return "released";
  if (d === OVULATION_DAY + 1) return "tube";
  return "gone";
}

/** True on the days of the bleeding. */
export function isBleeding(day: number): boolean {
  return phaseOf(day) === "blutung";
}

/** Fills {name} placeholders in a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match));
}
