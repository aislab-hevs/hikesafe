<script setup lang="ts">
import { computed, ref } from 'vue'
import { mdiCheckCircleOutline, mdiInformationOutline } from '@mdi/js'
import type { Pod } from '@/types/api-types'
import type { PodFeature } from '@/lib/pod/pod-choices.ts'

interface PodDialogFeatureFieldProps {
  pod: Pod
  feature: PodFeature
  color?: string
}

const props = defineProps<PodDialogFeatureFieldProps>()

const isHovering = ref<boolean>(false)

const textDisabled = computed<boolean>(() => !props.pod[props.feature] && !isHovering.value)
</script>

<template>
  <v-tooltip location="bottom left" max-width="400" open-delay="200" :offset="[-4, -40]">
    <template #activator="{ props }">
      <div
        v-bind="props"
        class="d-flex align-center px-1"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false"
      >
        <v-avatar>
          <div v-if="pod[feature]">
            <v-icon :icon="mdiCheckCircleOutline" :color />
          </div>
          <div v-else class="unselectable" :class="{ 'text-disabled': textDisabled }">-</div>
        </v-avatar>
        <div class="unselectable mr-1" :class="{ 'text-disabled': textDisabled }">
          {{ $t(`podChoices.featureShort.${feature}`) }}
        </div>
        <v-icon class="info-icon" :icon="mdiInformationOutline" :disabled="!isHovering" />
      </div>
    </template>
    <template #default>
      <div>{{ $t(`podChoices.title.${feature}`) }}</div>
    </template>
  </v-tooltip>
</template>

<style scoped>
.info-icon {
  font-size: 18px;
}
</style>
