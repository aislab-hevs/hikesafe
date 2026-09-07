<script setup lang="ts">
import { ref } from 'vue'
import { mdiStar, mdiStarHalf, mdiStarOutline } from '@mdi/js'

interface RouteRatingStarsProps {
  size?: string
  selectable?: boolean
  showNames?: boolean
  spacing?: string
  outlined?: boolean
}

const props = withDefaults(defineProps<RouteRatingStarsProps>(), {
  size: '18px',
  selectable: false,
  showNames: false,
  spacing: '0px',
  outlined: false,
})

const model = defineModel<number>({ default: 0 })
const hoverValue = ref<number | null>(null)

function hasHalfStar(index: number): boolean {
  return Math.floor(model.value) + 1 === index && model.value % 1 >= 0.5
}

function onMouseEnter(index: number): void {
  if (props.selectable) {
    hoverValue.value = index
  }
}

function onMouseLeave(): void {
  hoverValue.value = null
}

function onClick(index: number): void {
  if (props.selectable) {
    model.value = index
  }
}
</script>

<template>
  <div class="d-flex ga-3 align-center">
    <div class="d-flex" :style="{ gap: spacing }">
      <template v-for="index in 5" :key="index">
        <div
          class="d-flex position-relative"
          :class="{ 'cursor-pointer': selectable }"
          @mouseenter="onMouseEnter(index)"
          @mouseleave="onMouseLeave()"
          @click="onClick(index)"
        >
          <v-icon
            :icon="mdiStar"
            :color="(hoverValue ?? model) >= index ? 'amber-darken-1' : 'disabled'"
            :size
          />
          <v-icon
            v-if="outlined"
            class="position-absolute left-0 top-0"
            :icon="mdiStarOutline"
            color="amber-darken-1"
            :size
          />
          <v-icon
            v-if="hasHalfStar(index)"
            class="position-absolute left-0 top-0"
            :icon="mdiStarHalf"
            color="amber-darken-1"
            :size
          />
        </div>
      </template>
    </div>
    <div v-if="showNames && (hoverValue ?? model) > 0" class="text-amber-darken-1">
      {{ $t(`routeOverview.rating.name.rating${hoverValue ?? model}`) }}
    </div>
  </div>
</template>

<style scoped></style>
