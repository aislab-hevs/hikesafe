<script setup lang="ts">
import { ref } from 'vue'
import MissionForm from '@/components/mission/MissionForm.vue'
import MissionMap from '@/components/mission/MissionMap.vue'

const showOnlySelected = ref<boolean>(false)
</script>

<template>
  <div class="content d-flex flex-grow-1 ga-3">
    <v-card class="pa-3 flex-grow-1 mission-map-card">
      <MissionMap :showOnlySelected />
    </v-card>
    <MissionForm v-model:showOnlySelected="showOnlySelected" />
  </div>
</template>

<style scoped>
.content {
  width: 100%;
}

.content > div {
  width: 50%;
}

.mission-map-card {
  width: 100% !important;
}
</style>
