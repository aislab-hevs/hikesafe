<script setup lang="ts">
import { ref } from 'vue'
import { mdiInformation, mdiInformationOutline } from '@mdi/js'

interface KpiFeatureCardProps {
  title: string
  description?: string
  icon: string
  available?: boolean
}

defineProps<KpiFeatureCardProps>()

const isHovering = ref<boolean>(false)
</script>

<template>
  <v-card
    class="d-flex flex-column align-center justify-center ga-2 pa-3"
    :class="{ available }"
    elevation="0"
    border
  >
    <v-tooltip v-if="description" :text="description" location="bottom">
      <template #activator="{ props }">
        <v-icon
          v-bind="props"
          class="icon"
          size="20"
          :color="available ? 'warning' : 'secondary'"
          :icon="isHovering ? mdiInformation : mdiInformationOutline"
          @mouseenter="isHovering = true"
          @mouseleave="isHovering = false"
        />
      </template>
    </v-tooltip>
    <v-avatar
      :icon
      rounded
      :color="available ? 'warning' : 'secondary'"
      variant="tonal"
      size="40"
    />
    <div class="unselectable text-center">{{ title }}</div>
  </v-card>
</template>

<style scoped>
.icon {
  position: absolute;
  right: 8px;
  top: 8px;
}

.available {
  border-color: rgba(var(--v-theme-warning), 0.5);
  background-color: rgba(var(--v-theme-warning), 0.063);
}
</style>
