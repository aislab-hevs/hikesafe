<script setup>
defineProps({
  folder: { type: String, required: true },
  level: { type: Number, required: true },
  tooltip: { type: String, default: '' },
  openDelay: { type: Number, default: 500 },
  location: { type: String, default: 'bottom' },
})
</script>

<template>
  <span>
    <v-tooltip :disabled="!tooltip" :text="tooltip" :open-delay="openDelay" :location="location">
      <template #activator="{ props }">
        <img
          v-bind="props"
          :src="`/public/level-icons/${folder}/${level}.png`"
          :alt="`${folder}-${level}`"
        />
      </template>
    </v-tooltip>
  </span>
</template>

<style scoped>
img {
  width: 100%;
  height: 100%;
}
</style>
