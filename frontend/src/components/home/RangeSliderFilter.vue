<script setup>
const model = defineModel({ default: [0, 0] })
const props = defineProps({
  title: { type: String, required: true },
  choices: { type: Object },
  ticks: { type: Object },
  showLabels: { type: Boolean, default: false },
  filterKey: { type: String },
})
const emit = defineEmits(['end'])

const tickLength = props.ticks ? Object.keys(props.ticks)?.length : props.choices.length - 1
const defaultTicks = Array.from({ length: tickLength }, (_, i) => i + 1)
</script>

<template>
  <div class="d-flex mb-5">
    <div class="flex-grow-1" :style="{ maxWidth: showLabels && !ticks ? '68%' : '100%' }">
      <div>{{ title }}</div>
      <v-range-slider
        v-model="model"
        color="primary"
        step="1"
        :min="1"
        :max="tickLength"
        show-ticks="always"
        hide-details
        :ticks="ticks ?? defaultTicks"
        @end="(value) => emit('end', filterKey, value)"
      />
    </div>
    <div v-if="showLabels && !ticks" class="d-flex flex-column pl-3 justify-end">
      <small>{{ choices[model[0]].title }}</small>
      <small>{{ choices[model[1]].title }}</small>
    </div>
  </div>
</template>

<style scoped>
:deep(.v-slider-track__tick-label) {
  font-size: small;
}
</style>
