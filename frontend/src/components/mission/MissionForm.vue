<script setup>
import { mdiContentSave } from '@mdi/js'
import DatePicker from '@/components/general/DatePicker.vue'
import { useSegmentStore } from '@/stores/useSegmentStore.js'
import { computed } from 'vue'

defineProps({
  showOnlySelected: { type: Boolean, default: false },
})
const emit = defineEmits(['update:showOnlySelected'])

const segmentStore = useSegmentStore()

const segmentLength = computed(() => {
  const meters = segmentStore.selectedSegments.reduce((total, segment) => total + segment.length, 0)
  return (meters / 1000).toFixed(2)
})

function handleSave() {}
</script>

<template>
  <v-card class="pa-3 d-flex flex-column ga-3">
    <template v-if="segmentStore.selectedSegments.length">
      <div class="d-flex flex-column ga-3">
        <div class="d-flex justify-space-between align-center">
          <h2>Selection Info</h2>
          <v-checkbox
            label="Show selected segments only"
            hide-details
            density="compact"
            color="primary"
            @update:modelValue="(value) => emit('update:showOnlySelected', value)"
          />
        </div>
        <div>Number of selected segments: {{ segmentStore.selectedSegments.length }}</div>
        <div>Total distance of selected segments: {{ segmentLength }}km</div>
      </div>
      <v-divider />
      <div class="d-flex flex-column ga-3">
        <div class="d-flex justify-space-between align-center">
          <h2>Mission Settings</h2>
          <v-checkbox label="Reference Mission" hide-details density="compact" color="primary" />
        </div>
        <div class="d-flex ga-3 flex-column">
          <v-text-field
            variant="outlined"
            density="comfortable"
            label="Mission Name"
            hide-details="auto"
          />
          <v-select
            variant="outlined"
            density="comfortable"
            label="Volunteer"
            hide-details="auto"
          />
        </div>
        <DatePicker label="Due date" />
        <v-btn color="primary" :prepend-icon="mdiContentSave" @click="handleSave"
          >Create New Mission</v-btn
        >
      </div>
    </template>
    <div v-else class="d-flex flex-column flex-grow-1 justify-center align-center">
      <h2>Start by selecting some segments</h2>
      <div>Click on a segment to add/remove it</div>
    </div>
  </v-card>
</template>

<style scoped></style>
