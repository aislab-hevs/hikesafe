<script setup>
import { computed, reactive, watch } from 'vue'
import { useImageStore } from '@/stores/useImageStore.js'
import LevelGauge from '@/components/general/LevelGauge.vue'
import PodFeature from '@/components/general/PodFeature.vue'

const open = defineModel({ default: false })
const props = defineProps({ pod: { type: Object } })
const images = reactive({})

const imageStore = useImageStore()

watch(open, async () => {
  if (!open.value || !props.pod) return
  const promises = []
  Object.keys(images).forEach((key) => delete images[key])

  props.pod.images.forEach((id) => {
    const promise = async () => {
      images[id] = await imageStore.getImage(id)
    }
    promises.push(promise())
  })

  await Promise.all(promises)
})

const loading = computed(() => Object.keys(images).length !== props.pod.images.length)
</script>

<template>
  <v-dialog v-if="pod" v-model="open" max-width="60%">
    <v-card class="card" :loading="loading" style="border-radius: 12px">
      <div class="d-flex">
        <v-carousel v-if="!loading" hide-delimiter-background class="carousel">
          <v-carousel-item v-for="id in pod.images" :key="id" :src="images[id]" />
        </v-carousel>
        <v-skeleton-loader v-else class="carousel" />
        <div style="width: 40%">
          <h3>Pod Details</h3>
          <div class="d-flex flex-column">
            <LevelGauge name="Technical level" :level="pod.technicalLevel" />
            <LevelGauge name="Risk level" :level="pod.riskLevel" />
            <LevelGauge name="Irregularity level" :level="pod.irregularLevel" :max-level="4" />
            <LevelGauge name="Instability level" :level="pod.instabilityLevel" :max-level="4" />
            <LevelGauge name="Slipperiness level" :level="pod.slipperinessLevel" :max-level="4" />
            <LevelGauge name="Obstacle height level" :level="pod.obstacleHeightLevel" />
            <LevelGauge name="Steepness level" :level="pod.longitudinalGradientLevel" />
            <LevelGauge name="Width level" :level="pod.widthLevel" />
          </div>
          <h3 style="margin-top: 0.5rem">Features</h3>
          <PodFeature name="Ladders" :available="pod.hasLadders" />
          <PodFeature name="Stairs or bridges with view across" :available="pod.hasStairs" />
          <PodFeature name="Suspension bridges" :available="pod.hasBridges" />
          <PodFeature name="Exposed passages that cause vertigo" :available="pod.isVertigo" />
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.card {
  padding: 2rem;
}

.carousel {
  width: 60%;
  margin-right: 1rem;
}
</style>
