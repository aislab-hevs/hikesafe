<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import { computed, onBeforeMount, ref } from 'vue'
import { useImageStore } from '@/stores/useImageStore.js'

const props = defineProps({
  pod: { type: Object, required: true },
  types: { type: Array, required: true },
  openDialog: { type: Function },
})

const image = ref()
const imageStore = useImageStore()

onBeforeMount(async () => {
  if (!props.pod.images.length) return
  image.value = await imageStore.getImage(props.pod.images[0])
})

const chips = [
  { label: 'Risk Level', level: props.pod.riskLevel },
  { label: 'Technical Level', level: props.pod.technicalLevel },
]

const type = computed(() => props.types.find((t) => t.id === props.pod.typeId)?.name ?? 'Other')
</script>

<template>
  <div @click="openDialog">
    <strong>{{ type }}</strong>
    <div class="value-container mt-1 mb-2 d-flex ga-3 justify-space-between">
      <v-chip
        v-for="chip in chips"
        :key="chip.label"
        variant="flat"
        size="small"
        density="comfortable"
        :color="dangerColors[chip.level - 1]"
        label
        class="unselectable"
        >{{ chip.label }}: {{ chip.level }}
      </v-chip>
    </div>
    <img v-if="image" alt="pod-image" :src="image" style="width: 220px" />
  </div>
</template>

<style scoped>
strong {
  font-size: 14px;
}
</style>
