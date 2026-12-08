// The logic of the pregnancy timeline: it keeps the chosen stage inside the list and says how big the comparison picture
// is drawn. Pure, without Vue, so that it can be tested. The pictures are not to scale; they grow from stage to stage.

export type Kind = "mohn" | "traube" | "aprikose" | "melone" | "blumenkohl" | "kind";

export const KINDS: readonly Kind[] = ["mohn", "traube", "aprikose", "melone", "blumenkohl", "kind"];

/** Keeps a stage inside the list, as a whole number from 0 to count - 1. */
export function clampStage(stage: number, count: number): number {
  if (!Number.isFinite(stage) || count < 1) return 0;
  return Math.min(count - 1, Math.max(0, Math.round(stage)));
}

/** The radius of the comparison picture on the drawing, in drawing units. It grows with the stage. */
export function radiusOf(kind: Kind): number {
  const radii: Record<Kind, number> = { mohn: 3, traube: 9, aprikose: 16, melone: 28, blumenkohl: 36, kind: 46 };
  return radii[kind];
}

/** Fills {name} placeholders in a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match));
}
