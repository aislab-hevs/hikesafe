<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import RouteChoices, { type RouteChoice, type RouteLevel } from '@/lib/route-choices.ts'
import { useRouteStore } from '@/stores/useRouteStore.ts'

interface RouteLevelFilterProps {
  filter: RouteLevel
}

const props = defineProps<RouteLevelFilterProps>()
const routeStore = useRouteStore()

const { mdAndUp } = useDisplay()

const selected = computed<number[]>(() => routeStore.filters[props.filter] ?? [])

const choices = computed<RouteChoice[]>(() => RouteChoices.getChoiceForLevel(props.filter))
const minKey = computed<string>(() => choices.value[0]!.key)
const maxKey = computed<string>(() => choices.value[choices.value.length - 1]!.key)

function onSelect(level: number): void {
  const newFilter: number[] = [...selected.value]

  if (selected.value.includes(level)) {
    const index = selected.value.indexOf(level)
    if (index > -1) newFilter.splice(index, 1)
  } else {
    newFilter.push(level)
  }

  if (newFilter.length == 0) {
    routeStore.removeFilter(props.filter)
  } else {
    routeStore.addLevelFilter(props.filter, newFilter.sort())
  }
}
</script>

<template>
  <div>
    <div class="mb-2">{{ $t(`home.filterTitles.${filter}`) }}</div>
    <div class="d-flex flex-column d-md-inline-block">
      <div class="d-flex ga-2">
        <v-tooltip
          v-for="level in choices.length"
          :key="level"
          :text="$t(choices[level - 1]!.key)"
          location="bottom"
          open-delay="200"
        >
          <template #activator="{ props }">
            <v-card
              v-bind="props"
              class="d-flex align-center justify-center text-body-large font-weight-bold unselectable"
              :class="mdAndUp ? 'desktop-card' : 'mobile-card'"
              :color="`danger-${level}`"
              :variant="selected.includes(level) ? 'flat' : 'tonal'"
              @click="onSelect(level)"
            >
              {{ level }}
            </v-card>
          </template>
        </v-tooltip>
      </div>
      <div class="labels d-flex justify-space-between text-disabled text-body-medium">
        <div>{{ $t(minKey) }}</div>
        <div>{{ $t(maxKey) }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.labels {
  width: 0;
  min-width: 100%;
}

.desktop-card {
  width: 40px;
  height: 40px;
}

.mobile-card {
  width: 100%;
  height: 2.5rem;
}
</style>
