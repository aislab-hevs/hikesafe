<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import ValueRow from '@/components/general/ValueRow.vue'

defineProps({
  name: { type: String },
  level: { type: Number, default: 0 },
  maxLevel: { type: Number, default: 5 },
  topBorder: { type: Boolean, default: false },
  bottomBorder: { type: Boolean, default: true },
})
</script>

<template>
  <ValueRow :top-border="topBorder" :bottom-border="bottomBorder" style="height: 2.125rem">
    <span style="margin-right: 1rem">{{ name }}</span>
    <div class="d-flex ga-3" style="padding: 0.5rem 0 0.5rem 0.5rem">
      <div
        v-for="n in 5"
        :key="n"
        class="circle"
        :style="{
          ...(level >= n ? { backgroundColor: dangerColors[level - 1] } : {}),
          ...(n > maxLevel ? { visibility: 'hidden' } : {}),
        }"
      />
    </div>
  </ValueRow>
</template>

<style scoped>
.circle {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(var(--v-theme-surface-variant));
}
</style>
