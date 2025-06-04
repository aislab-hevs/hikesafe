<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import { computed, onMounted, ref } from 'vue'
import { useImageStore } from '@/stores/useImageStore.js'

const props = defineProps({
  pod: { type: Object, required: true },
  types: { type: Array, required: true },
  openDialog: { type: Function },
  marker: { type: Object, required: true },
  popup: { type: Object, required: true },
  map: { type: Object, required: true },
})

const componentRef = ref()
const image = ref()
const imageStore = useImageStore()

// The Popup is mounted in a separate Vue instance
onMounted(async () => {
  if (!props.pod.images.length) return
  // Center the map on the popup directly, after the mount
  center()
  image.value = await imageStore.getImage(props.pod.images[0])
  props.popup.on('popupopen', center)
})

function center() {
  const point = props.map.project(props.marker.getLatLng())
  point.y -= componentRef.value.clientHeight / 2
  props.map.panTo(props.map.unproject(point), { animate: true })
}

const chips = [
  { label: 'Risk Level', level: props.pod.riskLevel },
  { label: 'Technical Level', level: props.pod.technicalLevel },
]

const type = computed(() => props.types.find((t) => t.id === props.pod.typeId)?.name ?? 'Other')
defineExpose({ center })
</script>

<template>
  <div @click="openDialog" ref="componentRef">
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
      >
        {{ chip.label }}: {{ chip.level }}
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
  width: 220px;
  height: 220px;
  border-radius: 5px;
}

.image-div {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
