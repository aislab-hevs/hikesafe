<script setup>
defineProps({
  name: { type: String },
  level: { type: Number, default: 0 },
  maxLevel: { type: Number, default: 5 },
  bottomBorder: { type: Boolean, default: true },
})

const colors = ['#72B026', '#37A8DA', '#D152B8', '#F59630', '#D13D29']
</script>

<template>
  <div class="d-flex align-center justify-space-between" :class="{ 'bottom-border': bottomBorder }">
    <span style="margin-right: 1rem">{{ name }}</span>
    <div class="d-flex ga-3" style="padding: 0.5rem">
      <div
        v-for="n in 5"
        :key="n"
        class="circle"
        :style="{
          ...(level >= n ? { backgroundColor: colors[level - 1] } : {}),
          ...(n > maxLevel ? { visibility: 'hidden' } : {}),
        }"
      />
    </div>
  </div>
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

.bottom-border {
  border-bottom: solid 1px;
  border-color: rgba(var(--v-theme-surface-variant), 0.5);
}
</style>
