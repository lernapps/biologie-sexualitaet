<script setup lang="ts">
// The pregnancy timeline of the app: a slider moves through six stages of a pregnancy. A picture shows what the child is
// as big as, and a sentence gives the size and what is new. It shows a course that a table cannot show. It is for
// looking, not an exercise. The stages come from src/data/schwangerschaft.yaml. The logic is in the .ts file.
import { computed, ref, useId } from "vue";
import { clampStage, fill, radiusOf } from "./Schwangerschaftszeitleiste.ts";

const props = defineProps<{
  /** The stages, in the order of the pregnancy. */
  stages: {
    woche: number;
    kind: "mohn" | "traube" | "aprikose" | "melone" | "blumenkohl" | "kind";
    vergleich: string;
    wert: string;
    neu: string;
  }[];
  /** The label of the slider. */
  sliderLabel: string;
  /** Names a stage, with {woche}. */
  weekLabel: string;
  /** The description of the picture for screen readers, with {vergleich}. */
  pictureLabel: string;
  /** The note that the pictures are not to scale. */
  scaleNote: string;
}>();

const id = useId();
const stage = ref(0);
const current = computed(() => props.stages[clampStage(stage.value, props.stages.length)]!);
const radius = computed(() => radiusOf(current.value.kind));

function pick(value: number): void {
  stage.value = clampStage(value, props.stages.length);
}
</script>

<template>
  <div class="zeit">
    <p class="zeit-week" aria-live="polite">{{ fill(weekLabel, { woche: current.woche }) }}</p>
    <svg
      class="zeit-picture"
      viewBox="0 0 200 110"
      role="img"
      :aria-label="fill(pictureLabel, { vergleich: current.vergleich })"
    >
      <line x1="10" y1="100" x2="190" y2="100" stroke="#333" stroke-width="1.5" />
      <g :transform="`translate(100 ${100 - radius})`">
        <!-- the poppy seed: a tiny dark dot -->
        <circle v-if="current.kind === 'mohn'" r="3" fill="#2b2b3a" stroke="#333" stroke-width="1" />
        <!-- the grape: a purple ball with a stem -->
        <g v-else-if="current.kind === 'traube'">
          <circle r="9" fill="#8e6bbf" stroke="#333" stroke-width="1.5" />
          <path d="M0 -9 L2 -14" stroke="#333" stroke-width="1.5" />
        </g>
        <!-- the apricot: an orange ball with a crease -->
        <g v-else-if="current.kind === 'aprikose'">
          <circle r="16" fill="#f2a644" stroke="#333" stroke-width="1.5" />
          <path d="M0 -16 Q6 0 0 16" fill="none" stroke="#b86a1a" stroke-width="1.5" />
        </g>
        <!-- the melon: a large green ball with stripes -->
        <g v-else-if="current.kind === 'melone'">
          <circle r="28" fill="#c8d98f" stroke="#333" stroke-width="1.5" />
          <path d="M0 -28 Q-12 0 0 28 M0 -28 Q12 0 0 28 M-28 0 H28" fill="none" stroke="#7a9144" stroke-width="1.5" />
        </g>
        <!-- the cauliflower: a cluster of cream balls -->
        <g v-else-if="current.kind === 'blumenkohl'" fill="#f3ead2" stroke="#333" stroke-width="1.5">
          <circle cx="-16" cy="6" r="18" />
          <circle cx="16" cy="6" r="18" />
          <circle cx="0" cy="-14" r="20" />
          <circle cx="0" cy="12" r="20" />
        </g>
        <!-- the newborn: a long rounded shape, laid across the picture -->
        <g v-else>
          <rect x="-46" y="-12" width="92" height="24" rx="12" fill="#f3c9a8" stroke="#333" stroke-width="1.5" />
          <circle cx="-34" cy="0" r="14" fill="#f3c9a8" stroke="#333" stroke-width="1.5" />
        </g>
      </g>
    </svg>
    <p class="zeit-text" aria-live="polite">{{ current.wert }} {{ current.neu }}</p>
    <label class="zeit-label" :for="`${id}-slider`">{{ sliderLabel }}</label>
    <input
      :id="`${id}-slider`"
      class="zeit-slider"
      type="range"
      min="0"
      :max="stages.length - 1"
      step="1"
      :value="stage"
      :aria-valuetext="fill(weekLabel, { woche: current.woche })"
      @input="pick(Number(($event.target as HTMLInputElement).value))"
    />
    <div class="zeit-strip" role="group" :aria-label="sliderLabel">
      <button
        v-for="(item, index) in stages"
        :key="item.woche"
        type="button"
        class="zeit-cell"
        :class="{ 'zeit-now': index === stage }"
        :aria-pressed="index === stage"
        @click="pick(index)"
      >
        {{ item.woche }}
      </button>
    </div>
    <p class="zeit-note">{{ scaleNote }}</p>
  </div>
</template>

<style scoped>
.zeit {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 28rem;
}
.zeit-week {
  margin: 0;
  font-weight: 600;
}
.zeit-picture {
  width: 100%;
  max-height: 70vh;
  background: #fbf3ee;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
.zeit-text {
  margin: 0;
  min-height: 5rem;
}
.zeit-label {
  font-weight: 600;
}
.zeit-slider {
  box-sizing: border-box;
  margin: 0;
  width: 100%;
  min-height: 2.75rem;
}
.zeit-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}
.zeit-cell {
  min-height: 2.75rem;
  padding: 0;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  color: var(--page-text);
  background: var(--page-surface);
}
.zeit-now {
  outline: 3px solid var(--page-accent);
  outline-offset: 1px;
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.zeit-note {
  margin: 0;
  font-size: 0.875rem;
  color: var(--page-muted);
}
</style>
