<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { mdiCamera, mdiChevronLeft, mdiChevronRight } from '@mdi/js'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteInfoCardTitle from '@/components/route/RouteInfoCardTitle.vue'

interface RouteImageViewerEmits {
  click: []
}

defineEmits<RouteImageViewerEmits>()
const routeOverviewStore = useRouteOverviewStore()
const { loading, images, currentImage } = storeToRefs(routeOverviewStore)

const slideDirection = ref<'next' | 'previous'>('next')

function onNext(): void {
  slideDirection.value = 'next'

  if (currentImage.value + 1 > images.value.length - 1) currentImage.value = 0
  else currentImage.value += 1
}

function onPrevious(): void {
  slideDirection.value = 'previous'

  if (currentImage.value - 1 < 0) currentImage.value = images.value.length - 1
  else currentImage.value -= 1
}

function onDotClicked(index: number): void {
  slideDirection.value = index > currentImage.value ? 'next' : 'previous'
  currentImage.value = index
}
</script>

<template>
  <v-card class="pa-3 d-flex flex-column ga-3">
    <RouteInfoCardTitle :title="$t('routeOverview.difficultLocations')" :icon="mdiCamera" />
    <v-skeleton-loader class="flex-growth-1 h-100" :loading="loading || !images.length">
      <div v-if="images[currentImage]" class="image-container">
        <Transition :name="`slide-${slideDirection}`">
          <v-img
            class="image"
            :key="currentImage"
            :src="images[currentImage]!.src"
            @click="$emit('click')"
          />
        </Transition>
        <v-icon-btn
          class="navigation-button navigation-button-left"
          :icon="mdiChevronLeft"
          @click="onPrevious()"
        />
        <v-icon-btn
          class="navigation-button navigation-button-right"
          :icon="mdiChevronRight"
          @click="onNext()"
        />
        <div class="bottom-navigation">
          <div
            v-for="(image, index) in images"
            :key="image.podId"
            class="circle"
            :class="{ active: currentImage === index }"
            @click="onDotClicked(index)"
          />
        </div>
      </div>
    </v-skeleton-loader>
  </v-card>
</template>

<style scoped>
.image-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
}

.image:hover {
  cursor: pointer;
}

.navigation-button {
  position: absolute;
  top: 50%;
  z-index: 999;
  transform: translateY(-50%);
}

.navigation-button-left {
  left: 8px;
}

.navigation-button-right {
  right: 8px;
}

.bottom-navigation {
  position: absolute;
  bottom: 0;
  z-index: 2;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 16px;
  background-color: rgba(var(--v-theme-background), var(--v-disabled-opacity));
  padding: 8px;
}

.circle {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background-color: rgba(var(--v-theme-surface-variant), 0.5);
}

.circle.active {
  background-color: rgb(var(--v-theme-surface-variant));
}

.circle:hover {
  background-color: rgb(var(--v-theme-surface-variant));
  cursor: pointer;
}

/** Transition classes */
.slide-next-enter-active,
.slide-next-leave-active,
.slide-previous-enter-active,
.slide-previous-leave-active {
  transition: transform 0.3s ease;
}

.slide-next-leave-active,
.slide-previous-leave-active {
  position: absolute;
  inset: 0;
}

.slide-next-enter-from {
  transform: translateX(100%);
}

.slide-next-leave-to {
  transform: translateX(-100%);
}

.slide-previous-enter-from {
  transform: translateX(-100%);
}

.slide-previous-leave-to {
  transform: translateX(100%);
}
</style>
