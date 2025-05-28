<script setup>
import { mdiPlus } from '@mdi/js'
import MissionList from '@/components/mission/MissionList.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function newMission() {
  router.push('missions/new')
}
</script>

<template>
  <div class="ma-3">
    <div class="d-flex justify-space-between mb-3">
      <h2>Mission List</h2>
      <v-btn :prepend-icon="mdiPlus" color="primary" @click="newMission">New Mission</v-btn>
    </div>
    <MissionList />
  </div>
</template>

<style scoped></style>
