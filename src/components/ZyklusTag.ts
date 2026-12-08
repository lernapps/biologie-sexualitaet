// The logic of ZyklusTag.vue, an exercise: the learner moves through the days of the example cycle and stops at a day
// that fits a description, for example a day when the egg cell has left the ovary. A task is one description of the
// app's list; an answer is the day. Pure functions, which the build tests over fixed seeds (the exercise contract).

/** The props the logic needs: the descriptions with the first and last day that fit each, and the two mistake messages. */
export interface Props {
  tasks: string[];
  from: number[];
  to: number[];
  mistakeEarly?: string;
  mistakeLate?: string;
}

export interface Task {
  /** The number of the description in the props. */
  index: number;
  /** The first day that fits. */
  from: number;
  /** The last day that fits. */
  to: number;
}

/** The day the learner stopped at. */
export type Answer = number;

/** A small seeded random generator (mulberry32). */
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The task of `seed`: one description of the list, with the days that fit it. */
export function generate(seed: number, props?: Props): Task {
  const count = props?.tasks.length ?? 1;
  const index = Math.floor(random(seed)() * count);
  return { index, from: props?.from[index] ?? 14, to: props?.to[index] ?? 15 };
}

/** Whether the day fits the description. */
export function check(task: Task, answer: Answer): boolean {
  return answer >= task.from && answer <= task.to;
}

/** The first day that fits. */
export function solution(task: Task): Answer {
  return task.from;
}

/** A wrong answer: the day before the first one that fits (the day after the last when there is none before). */
export function wrong(task: Task): Answer {
  return task.from > 1 ? task.from - 1 : task.to + 1;
}

/** The answer of each typical mistake of about.mistakes: a day too early, a day too late. */
export function mistakes(task: Task): (Answer | undefined)[] {
  return [task.from > 1 ? task.from - 1 : undefined, task.to < 28 ? task.to + 1 : undefined];
}

/** The app's message for a wrong answer, from the props: too early or too late. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  if (answer < task.from) return props.mistakeEarly;
  if (answer > task.to) return props.mistakeLate;
  return undefined;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const a = task.from;
  const b = task.to;
  return {
    task: props.tasks[task.index] ?? "",
    solution: a === b ? `Tag ${a}` : `Tag ${a} bis Tag ${b}`,
  };
}

/** The task as a learner reads it: the first description. */
export function template(props: Props, _lang: string): string {
  return props.tasks[0] ?? "";
}

/** What sets a task: the number of the description. */
export function params(task: Task, _props: Props, _lang: string): Record<string, number> {
  return { beschreibung: task.index + 1 };
}

/** An answer as text. */
export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return `Tag ${answer}`;
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Das Kind sieht das Schema eines Zyklus mit 28 Tagen: Eierstock, Eileiter, Gebärmutter und einen Tageregler. Es soll den Regler auf einen Tag stellen, der zu einer Beschreibung passt, zum Beispiel: Die Eizelle hat den Eierstock gerade verlassen. Dann drückt es „Prüfen“.",
  answer: "Der Tag des Zyklus, auf den der Regler steht.",
  correct: "Richtig, wenn der Tag zwischen dem ersten und dem letzten passenden Tag der Beschreibung liegt.",
  mistakes: [
    "Ein Tag zu früh: Der Vorgang hat noch nicht stattgefunden.",
    "Ein Tag zu spät: Der Vorgang ist schon vorbei.",
  ],
};
