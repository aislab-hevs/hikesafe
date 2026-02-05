<script setup lang="ts">
import { useRouter } from 'vue-router'
import { mdiPlus } from '@mdi/js'
import H2Title from '@/components/general/titles/H2Title.vue'
import MissionList from '@/components/mission/MissionList.vue'
import { useTemplateRef } from 'vue'

const router = useRouter()
const titleRef = useTemplateRef<InstanceType<typeof MissionList>>('titleRef')

function newMission(): void {
  router.push('missions/new')
}
</script>

<template>
  <div class="ma-3">
    <div class="d-flex justify-space-between mb-3 align-center" ref="titleRef">
      <H2Title>{{ $t('missions.missionList') }}</H2Title>
      <v-btn :prepend-icon="mdiPlus" color="primary" @click="newMission">
        {{ $t('missions.newMission') }}</v-btn
      >
    </div>
    <MissionList v-if="titleRef" :offsetHeight="titleRef.offsetHeight" />
  </div>
</template>

<style scoped></style>
