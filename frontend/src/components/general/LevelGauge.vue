<script setup lang="ts">
import { computed } from 'vue'
import { dangerColors } from '@/lib/danger-colors.ts'
import ValueRow from '@/components/general/ValueRow.vue'

interface LevelGaugeProps {
  name: string
  level?: number
  maxLevel?: number
  topBorder?: boolean
  bottomBorder?: boolean
}

const props = withDefaults(defineProps<LevelGaugeProps>(), {
  level: 0,
  maxLevel: 5,
  topBorder: false,
  bottomBorder: true,
})

const color = computed<string>(() => dangerColors[props.level - 1] ?? dangerColors[0])
</script>

<template>
  <ValueRow :top-border="topBorder" :bottom-border="bottomBorder">
    <span class="mr-4">{{ name }}</span>
    <div class="d-flex ga-2 circle-container">
      <div
        v-for="n in 5"
        :key="n"
        class="circle"
        :style="{ backgroundColor: level! >= n ? color : 'transparent', borderColor: color }"
      />
    </div>
  </ValueRow>
</template>

<style scoped>
.circle-container {
  padding: 0.5rem 0 0.5rem 0.5rem;
}

.circle {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(var(--v-theme-surface-variant));
}
</style>
