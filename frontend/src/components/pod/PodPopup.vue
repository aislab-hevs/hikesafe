<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Pod } from '@/types/api-types'
import DangerColors from '@/lib/danger-colors.ts'
import POD_TYPE, { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import { useImageStore } from '@/stores/useImageStore.ts'

interface PodPopupProps {
  pod: Pod | null | undefined
  usePrivateImage?: boolean
}

const props = withDefaults(defineProps<PodPopupProps>(), { usePrivateImage: false })

const imageStore = useImageStore()

const image = ref<string | null>()

watch(
  () => props.pod,
  async () => {
    if (!props.pod?.images.length) return
    image.value = await imageStore.getImage(props.pod.images[0]!, props.usePrivateImage)
  },
  { immediate: true },
)

const chips = computed<{ key: string; level: number }[]>(() => {
  if (!props.pod) return []
  return [
    { key: 'riskLevel', level: props.pod.riskLevel },
    { key: 'technicalLevel', level: props.pod.technicalLevel },
  ]
})

const type = computed<string>(() =>
  PodTypeUtils.getTranslationKey(props.pod?.type ?? POD_TYPE.OTHER),
)
</script>

<template>
  <div>
    <strong>{{ $t(type) }}</strong>
    <div class="value-container mt-1 mb-2 d-flex ga-3 justify-space-between">
      <v-chip
        v-for="chip in chips"
        :key="chip.key"
        variant="flat"
        size="small"
        density="comfortable"
        :color="DangerColors.getLevelColor(chip.level)"
        label
      >
        {{
          $t(`fieldNames.numbered`, {
            label: $t(`fieldNames.${chip.key}`),
            level: chip.level,
          })
        }}
      </v-chip>
    </div>
    <div v-if="image" class="image image-div" :style="{ backgroundImage: `url(${image})` }" />
    <v-skeleton-loader v-else class="image" theme="light" />
  </div>
</template>

<style scoped>
strong {
  font-size: 14px;
}

.image {
  height: 220px;
  border-radius: 5px;
}

.image-div {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
