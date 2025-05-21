<script setup>
import MissionMap from '@/components/mission/MissionMap.vue'
import MissionForm from '@/components/mission/MissionForm.vue'
import { ref } from 'vue'

const selectedSegments = ref([])
</script>

<template>
  <div class="pa-3 flex-grow-1 d-flex flex-column pt-2">
    <h2 class="mb-1">Create New Mission</h2>
    <div class="content d-flex flex-grow-1 ga-3">
      <v-card class="pa-3 flex-grow-1" style="width: 100%">
        <MissionMap v-model:selected-segments="selectedSegments" />
      </v-card>
      <MissionForm :selected-segments="selectedSegments" />
    </div>
  </div>
</template>

<style scoped>
.content {
  width: 100%;
}

.content > div {
  width: 50%;
}
</style>
