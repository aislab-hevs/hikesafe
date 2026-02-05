<script setup lang="ts">
interface KpiCardProps {
  title: string
  content: string
  unit?: string
  icon?: string
  color?: string
}

withDefaults(defineProps<KpiCardProps>(), { color: 'primary' })
</script>

<template>
  <v-card class="w-100 pa-3 d-flex flex-column justify-space-between" elevation="0" border>
    <div class="text-title-medium unselectable">{{ title }}</div>
    <div class="d-flex justify-space-between align-end">
      <div class="d-flex align-end">
        <div :class="`text-${color}`" class="text-headline-large font-weight-bold">
          {{ content }}
        </div>
        <div v-if="unit" class="ml-2 unselectable">{{ unit }}</div>
      </div>
      <v-avatar v-if="icon" :color rounded variant="tonal">
        <v-icon :icon />
      </v-avatar>
    </div>
  </v-card>
</template>

<style scoped></style>
