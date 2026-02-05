<script setup lang="ts">
import type { Anchor } from 'vuetify/framework'

interface LevelIconProps {
  folder: string
  level: number
  tooltip?: string
  openDelay?: number
  location?: Anchor
}
withDefaults(defineProps<LevelIconProps>(), { tooltip: '', openDelay: 500, location: 'bottom' })
</script>

<template>
  <span>
    <v-tooltip :disabled="!tooltip" :text="tooltip" :open-delay="openDelay" :location="location">
      <template #activator="{ props }">
        <img
          v-bind="props"
          class="w-100 h-100"
          :src="`/level-icons/${folder}/${level}.png`"
          :alt="`${folder}-${level}`"
        />
      </template>
    </v-tooltip>
  </span>
</template>

<style scoped></style>
