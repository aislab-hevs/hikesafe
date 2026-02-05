<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Pod } from '@/types/api-types'
import { useImageStore } from '@/stores/useImageStore.ts'

interface PodImageCarouselProps {
  pod: Pod
}

const props = defineProps<PodImageCarouselProps>()
const imageStore = useImageStore()

const images = ref<{ [key: number]: string }>({})
const open = ref<boolean>(false)
const selectedId = ref<number>()

const loaded = computed<boolean>(() => props.pod.images.every((id) => !!images.value[id]))

watch(
  () => props.pod.images,
  () => {
    props.pod.images.forEach((id) => {
      imageStore.getImage(id, true).then((image) => (images.value[id] = image))
    })
  },
  { immediate: true },
)

function openDialog(id: number): void {
  selectedId.value = id
  open.value = true
}

function closeDialog(): void {
  open.value = false
  selectedId.value = undefined
}
</script>

<template>
  <v-carousel v-if="loaded" class="carousel" hide-delimiter-background height="100%">
    <v-carousel-item
      v-for="id in pod.images"
      :key="id"
      class="carousel-item"
      :src="images[id]"
      cover
      @click="openDialog(id)"
    />
  </v-carousel>
  <v-skeleton-loader v-else class="carousel" />
  <v-dialog v-model="open" fullscreen>
    <div class="pa-6 h-100 w-100">
      <v-img :src="images[selectedId!]" @click="closeDialog()" />
    </div>
  </v-dialog>
</template>

<style scoped>
.carousel {
  min-height: 40%;
  border-radius: 5px;
}

.carousel-item:hover {
  cursor: pointer;
}
</style>
