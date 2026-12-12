import { expect, test } from "vite-plus/test";
import { about, check, describe, generate, mistakes, reason, solution, wrong } from "./ZyklusTag.ts";

const props = {
  tasks: ["Eizelle hat den Eierstock verlassen.", "Eizelle reift, keine Blutung.", "Schleimhaut dick."],
  from: [14, 6, 15],
  to: [15, 13, 26],
  mistakeEarly: "zu früh",
  mistakeLate: "zu spät",
};

test("every task has a right answer; the day before and after are wrong", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.index).toBeGreaterThanOrEqual(0);
    expect(task.index).toBeLessThan(props.tasks.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const answer of mistakes(task)) if (answer !== undefined) expect(check(task, answer)).toBe(false);
  }
});

test("the three tasks are all drawn over the seeds", () => {
  const seen = new Set<number>();
  for (let seed = 1; seed <= 50; seed++) seen.add(generate(seed, props).index);
  expect(seen.size).toBe(3);
});

test("describe states the task; a day too early or too late gets its message", () => {
  const task = generate(7, props);
  expect(task.index).toBe(0);
  expect(describe(task, props, "de")).toEqual({
    task: "Eizelle hat den Eierstock verlassen.",
    solution: "Tag 14 bis Tag 15",
  });
  expect(reason(task, 10, props)).toBe("zu früh");
  expect(reason(task, 20, props)).toBe("zu spät");
  expect(reason(task, 14, props)).toBeUndefined();
  expect(about.mistakes).toHaveLength(2);
});
