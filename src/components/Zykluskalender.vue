<script setup lang="ts">
// The cycle calendar of the app: a slider moves through the 28 days of an example cycle. Beside it, a schema shows the
// egg cell in the ovary and the lining of the womb, and a sentence names the phase. It shows a course that a fixed
// figure cannot show. It is for looking, not an exercise. The logic is in Zykluskalender.ts.
import { computed, ref, useId } from "vue";
import {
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

const props = defineProps<{
  /** The label of the slider, for screen readers and above it. */
  sliderLabel: string;
  /** Names the day, with {day} and {days}. */
  dayLabel: string;
  /** Name of the button that goes back to day 1. */
  resetLabel: string;
  /** The sentence for the days of the bleeding. */
  textBlutung: string;
  /** The sentence for the days of the build-up. */
  textAufbau: string;
  /** The sentence for the ovulation day. */
  textEisprung: string;
  /** The sentence for the days after the ovulation. */
  textVorbereitung: string;
  /** The description of the schema for screen readers, with {phase} for the sentence of the day. */
  schemaLabel: string;
  /** The legend: the egg cell. */
  legendEgg: string;
  /** The legend: the lining of the womb. */
  legendLining: string;
  /** The legend: the days of the bleeding. */
  legendBleeding: string;
  /** The legend: the ovulation day. */
  legendOvulation: string;
  /** The first day to show, 1 to 28. */
  start?: number;
}>();

const id = useId();
const day = ref(clampDay(props.start ?? 1));
const phase = computed(() => phaseOf(day.value));
const sentence = computed(() => {
  const texts = {
    blutung: props.textBlutung,
    aufbau: props.textAufbau,
    eisprung: props.textEisprung,
    vorbereitung: props.textVorbereitung,
  };
  return texts[phase.value];
});
const days = Array.from({ length: CYCLE_DAYS }, (_, index) => index + 1);
const egg = computed(() => eggPlace(day.value));
// the lining: a block inside the womb, as high as the thickness says
const liningHeight = computed(() => 6 + (liningThickness(day.value) * 52) / 100);
const follicleRadius = computed(() => 4 + (follicleSize(day.value) * 12) / 100);

function pick(value: number): void {
  day.value = clampDay(value);
}
</script>

<template>
  <div class="zyklus">
    <p class="zyklus-day" aria-live="polite">{{ fill(dayLabel, { day, days: CYCLE_DAYS }) }}</p>
    <svg class="zyklus-schema" viewBox="0 0 320 170" role="img" :aria-label="fill(schemaLabel, { phase: sentence })">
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
    <p class="zyklus-sentence" aria-live="polite">{{ sentence }}</p>
    <div class="zyklus-strip" role="group" :aria-label="sliderLabel">
      <button
        v-for="d in days"
        :key="d"
        type="button"
        class="zyklus-cell"
        :class="{
          'zyklus-bleeding': isBleeding(d),
          'zyklus-ovulation': d === OVULATION_DAY,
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
    <button type="button" class="zyklus-reset" @click="pick(1)">{{ resetLabel }}</button>
    <ul class="zyklus-legend">
      <li><span class="zyklus-key zyklus-key-egg" aria-hidden="true"></span>{{ legendEgg }}</li>
      <li><span class="zyklus-key zyklus-key-lining" aria-hidden="true"></span>{{ legendLining }}</li>
      <li><span class="zyklus-key zyklus-key-bleeding" aria-hidden="true"></span>{{ legendBleeding }}</li>
      <li><span class="zyklus-key zyklus-key-ovulation" aria-hidden="true">●</span>{{ legendOvulation }}</li>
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
  margin: 0;
  width: 100%;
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
