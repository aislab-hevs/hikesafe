<script setup>
import { mdiContentSave } from '@mdi/js'
import DatePicker from '@/components/general/DatePicker.vue'
import { useSegmentStore } from '@/stores/useSegmentStore.js'

const segmentStore = useSegmentStore()
</script>

<template>
  <v-card class="pa-3 d-flex flex-column ga-3">
    <div class="d-flex flex-column ga-3">
      <div class="d-flex justify-space-between align-center">
        <h2>Selection Info</h2>
        <v-checkbox
          label="Show selected segments only"
          hide-details
          density="compact"
          color="primary"
        />
      </div>
      <div>Number of selected segments: {{ segmentStore.selectedSegments.length }}</div>
      <div>Total distance of selected segments: 2.17km</div>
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
        <v-select variant="outlined" density="comfortable" label="Volunteer" hide-details="auto" />
      </div>
      <DatePicker label="Due date" />
      <v-btn color="primary" :prepend-icon="mdiContentSave" @click="console.log(selectedSegments)"
        >Create New Mission</v-btn
      >
    </div>
  </v-card>
</template>

<style scoped></style>
