<script setup lang="ts">
// The cycle exercise: the learner moves a slider through the 28 days of the example cycle and stops at a day that fits
// the description of the task. The schema shows the egg cell and the lining of the womb for the day, but names no
// phase. The logic is in ZyklusTag.ts. It is the input of the task: it emits the day with answer, and the explainer
// draws "Prüfen", checks the answer and gives the feedback with the message of a typical mistake.
import { computed, ref, useId } from "vue";
import { CYCLE_DAYS, clampDay, eggPlace, fill, follicleSize, isBleeding, liningThickness } from "./Zykluskalender.ts";
import { generate } from "./ZyklusTag.ts";

const props = defineProps<{
  /** The descriptions, one per task: the learner stops at a day that fits. */
  tasks: string[];
  /** The first day that fits each description. */
  from: number[];
  /** The last day that fits each description. */
  to: number[];
  /** The message when the day is too early. */
  mistakeEarly: string;
  /** The message when the day is too late. */
  mistakeLate: string;
  /** The label of the slider. */
  sliderLabel: string;
  /** Names the day, with {day} and {days}. */
  dayLabel: string;
  /** The description of the schema for screen readers, with {day}. */
  schemaLabel: string;
  /** The legend: the egg cell. */
  legendEgg: string;
  /** The legend: the lining of the womb. */
  legendLining: string;
  /** The legend: the days of the bleeding. */
  legendBleeding: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the slider gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number] }>();

const id = useId();
const current = computed(() => generate(props.seed, props));
const day = ref(1);
const egg = computed(() => eggPlace(day.value));
const liningHeight = computed(() => 6 + (liningThickness(day.value) * 52) / 100);
const follicleRadius = computed(() => 4 + (follicleSize(day.value) * 12) / 100);
const days = Array.from({ length: CYCLE_DAYS }, (_, index) => index + 1);

function pick(value: number): void {
  day.value = clampDay(value);
  emit("answer", day.value);
}
</script>

<template>
  <div class="zyklus" :class="{ 'zyklus-checked': checked }">
    <p>{{ tasks[current.index] }}</p>
    <p class="zyklus-day" aria-live="polite">{{ fill(dayLabel, { day, days: CYCLE_DAYS }) }}</p>
    <svg class="zyklus-schema" viewBox="0 0 320 170" role="img" :aria-label="fill(schemaLabel, { day })">
      <defs>
        <pattern :id="`${id}-hatch`" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#d9677f" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#7a1f33" stroke-width="2" />
        </pattern>
      </defs>
      <!-- the tube: from the ovary on the left to the womb in the middle -->
      <path d="M52 62 C 90 20, 150 24, 180 56" fill="none" stroke="#e8792a" stroke-width="7" stroke-linecap="round" />
      <path d="M268 62 C 230 20, 180 24, 160 56" fill="none" stroke="#e8792a" stroke-width="7" stroke-linecap="round" />
      <!-- the womb: a pear, its inside shows the lining -->
      <path d="M120 54 Q170 26 220 54 L202 120 Q170 150 138 120 Z" fill="#f2c8d2" stroke="#333" stroke-width="2" />
      <path
        :d="`M144 ${118 - liningHeight} L196 ${118 - liningHeight} L192 118 L148 118 Z`"
        :fill="isBleeding(day) ? `url(#${id}-hatch)` : '#d9677f'"
        stroke="#7a1f33"
        stroke-width="1.5"
      />
      <!-- the ovary on the left; the egg cell matures inside -->
      <ellipse cx="46" cy="84" rx="28" ry="22" fill="#b9a2da" stroke="#333" stroke-width="2" />
      <circle v-if="egg === 'ovary'" cx="46" cy="84" :r="follicleRadius" fill="#fff" stroke="#333" stroke-width="2" />
      <circle v-if="egg === 'ovary'" cx="46" cy="84" r="3.5" fill="#e8792a" stroke="#333" stroke-width="1" />
      <circle v-if="egg === 'released'" cx="62" cy="62" r="5" fill="#e8792a" stroke="#333" stroke-width="1.5" />
      <circle v-if="egg === 'tube'" cx="108" cy="36" r="5" fill="#e8792a" stroke="#333" stroke-width="1.5" />
      <!-- the other ovary on the right stays quiet -->
      <ellipse cx="274" cy="84" rx="28" ry="22" fill="#b9a2da" stroke="#333" stroke-width="2" />
    </svg>
    <div class="zyklus-strip" role="group" :aria-label="sliderLabel">
      <button
        v-for="d in days"
        :key="d"
        type="button"
        class="zyklus-cell"
        :class="{
          'zyklus-bleeding': isBleeding(d),
          'zyklus-now': d === day,
        }"
        :aria-pressed="d === day"
        :aria-label="fill(dayLabel, { day: d, days: CYCLE_DAYS })"
        @click="pick(d)"
      >
        {{ d }}
      </button>
    </div>
    <label class="zyklus-label" :for="`${id}-slider`">{{ sliderLabel }}</label>
    <input
      :id="`${id}-slider`"
      class="zyklus-slider"
      type="range"
      min="1"
      :max="CYCLE_DAYS"
      step="1"
      :value="day"
      @input="pick(Number(($event.target as HTMLInputElement).value))"
    />
    <ul class="zyklus-legend">
      <li><span class="zyklus-key zyklus-key-egg" aria-hidden="true"></span>{{ legendEgg }}</li>
      <li><span class="zyklus-key zyklus-key-lining" aria-hidden="true"></span>{{ legendLining }}</li>
      <li><span class="zyklus-key zyklus-key-bleeding" aria-hidden="true"></span>{{ legendBleeding }}</li>
    </ul>
  </div>
</template>

<style scoped>
.zyklus {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 28rem;
}
.zyklus-day {
  margin: 0;
  font-weight: 600;
}
.zyklus-schema {
  width: 100%;
  max-height: 70vh;
  background: #fbf3ee;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
.zyklus-sentence {
  margin: 0;
  min-height: 3.5rem;
}
.zyklus-strip {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
.zyklus-cell {
  min-height: 2.75rem;
  padding: 0;
  font-size: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  color: var(--page-text);
  background: var(--page-surface);
}
.zyklus-bleeding {
  background-image: repeating-linear-gradient(45deg, rgb(217 103 127 / 45%) 0 3px, transparent 3px 6px);
  font-weight: 700;
}
.zyklus-ovulation {
  border: 2px solid var(--page-text);
  font-weight: 700;
}
.zyklus-now {
  outline: 3px solid var(--page-accent);
  outline-offset: 1px;
  background-color: var(--page-accent);
  color: var(--page-on-accent);
}
.zyklus-label {
  font-weight: 600;
}
.zyklus-slider {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  min-height: 2.75rem;
}
.zyklus-reset {
  align-self: flex-start;
  min-height: 2.75rem;
  padding: 0 1rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  color: var(--page-text);
  background: var(--page-surface);
}
.zyklus-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
}
.zyklus-key {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  margin-right: 0.35rem;
  vertical-align: middle;
  border: 1px solid var(--page-text);
  text-align: center;
  line-height: 1rem;
  font-size: 0.7rem;
}
.zyklus-key-egg {
  background: #e8792a;
  border-radius: 50%;
}
.zyklus-key-lining {
  background: #d9677f;
}
.zyklus-key-bleeding {
  background-image: repeating-linear-gradient(45deg, #d9677f 0 3px, transparent 3px 6px);
}
</style>
