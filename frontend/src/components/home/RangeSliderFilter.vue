<script lang="ts" setup>
import type { RouteChoice } from '@/lib/route-choices.ts'

interface RangeSliderFilterProps {
  translationKey: string
  choices?: RouteChoice[]
  ticks?: { [key: number]: string }
  showLabels?: boolean
  filterKey: string
}

interface RangeSliderFilterEmits {
  end: [string, [number, number]]
}

const model = defineModel<[number, number]>({ default: () => [0, 0] })
const props = withDefaults(defineProps<RangeSliderFilterProps>(), { showLabels: false })
defineEmits<RangeSliderFilterEmits>()

const tickLength = props.ticks ? Object.keys(props.ticks)?.length : props.choices!.length - 1
const defaultTicks = Array.from({ length: tickLength }, (_, i) => i + 1)
</script>

<template>
  <div class="d-flex mb-5">
    <div :style="{ maxWidth: showLabels && !ticks ? '68%' : '100%' }" class="flex-grow-1">
      <div>{{ $t(`home.filterTitles.${translationKey}`) }}</div>
      <v-range-slider
        v-model="model"
        color="primary"
        step="1"
        :min="1"
        :max="tickLength"
        show-ticks="always"
        hide-details
        :ticks="ticks ?? defaultTicks"
        @end="(value: [number, number]) => $emit('end', filterKey, value)"
      />
    </div>
    <div v-if="showLabels && !ticks" class="d-flex flex-column pl-3 justify-end">
      <small>{{ $t(choices![model[0]]!.key) }}</small>
      <small>{{ $t(choices![model[1]]!.key) }}</small>
    </div>
  </div>
</template>

<style scoped>
:deep(.v-slider-track__tick-label) {
  font-size: small;
}
</style>
