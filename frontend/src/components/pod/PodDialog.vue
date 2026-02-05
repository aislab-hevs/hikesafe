<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import type { Pod } from '@/types/api-types'
import { useImageStore } from '@/stores/useImageStore.ts'
import LevelGauge from '@/components/general/LevelGauge.vue'
import PodFeature from '@/components/general/PodFeature.vue'
import H3Title from '@/components/general/titles/H3Title.vue'

interface PodDialogProps {
  pod: Pod | null | undefined
  usePrivateImage?: boolean
}

const open = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<PodDialogProps>(), { usePrivateImage: false })
const images = reactive<{ [key: string]: string }>({})

const imageStore = useImageStore()

watch(open, async () => {
  if (!open.value || !props.pod) return
  const promises: Promise<void>[] = []
  Object.keys(images).forEach((key) => delete images[key])

  props.pod.images.forEach((id) => {
    const promise = async () => {
      images[id] = await imageStore.getImage(id, props.usePrivateImage)
    }
    promises.push(promise())
  })

  await Promise.all(promises)
})

const loading = computed<boolean>(() => Object.keys(images).length !== props.pod?.images.length)

const levels = computed<{ key: string; level: number }[]>(() => {
  if (!props.pod) return []
  return [
    { key: 'technicalLevel', level: props.pod.technicalLevel },
    { key: 'riskLevel', level: props.pod.riskLevel },
    { key: 'irregularLevel', level: props.pod.irregularLevel },
    { key: 'instabilityLevel', level: props.pod.instabilityLevel },
    { key: 'slipperinessLevel', level: props.pod.slipperinessLevel },
    { key: 'obstacleHeightLevel', level: props.pod.obstacleHeightLevel },
    { key: 'longitudinalGradientLevel', level: props.pod.longitudinalGradientLevel },
    { key: 'widthLevel', level: props.pod.widthLevel },
  ]
})

const features = computed<{ key: string; available: boolean }[]>(() => {
  if (!props.pod) return []
  return [
    { key: 'hasLadders', available: props.pod.hasLadders },
    { key: 'hasStairs', available: props.pod.hasStairs },
    { key: 'hasBridges', available: props.pod.hasBridges },
    { key: 'isVertigo', available: props.pod.isVertigo },
  ]
})
</script>

<template>
  <v-dialog v-if="pod" v-model="open" max-width="60%">
    <v-card class="card" :loading="loading">
      <div class="d-flex card-content">
        <v-carousel v-if="!loading" class="carousel" hide-delimiter-background>
          <v-carousel-item v-for="id in pod.images" :key="id" :src="images[id]" />
        </v-carousel>
        <v-skeleton-loader v-else class="carousel" />
        <div class="info-container">
          <H3Title>{{ $t('routeOverview.podDetails') }}</H3Title>
          <div class="d-flex flex-column level-info-container">
            <LevelGauge
              v-for="level in levels"
              :key="level.key"
              :name="$t(`fieldNames.${level.key}`)"
              :level="level.level"
            />
          </div>
          <H3Title>{{ $t('routeOverview.features') }}</H3Title>
          <PodFeature
            v-for="feature in features"
            :key="feature.key"
            :name="$t(`fieldNames.${feature.key}`)"
            :available="feature.available"
          />
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.card {
  padding: 2rem;
  border-radius: 12px;
}

.card-content {
  height: 500px;
}

.carousel {
  width: 60%;
  margin-right: 1rem;
}

.info-container {
  width: 40%;
  overflow: auto;
  scrollbar-width: none;
}

.level-info-container {
  margin-bottom: 0.5rem;
}
</style>
