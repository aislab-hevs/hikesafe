<script setup lang="ts">
import { ref } from 'vue'
import { mdiChevronDown } from '@mdi/js'
import H4Title from '@/components/general/titles/H4Title.vue'

interface PodListFilterButtonProps {
  name: string
  selectedItems?: number
  showSelectAll?: boolean
  showReset?: boolean
}

interface PodListFilterButtonEmits {
  selectAll: []
  reset: []
}

defineProps<PodListFilterButtonProps>()
defineEmits<PodListFilterButtonEmits>()

const menuOpen = ref<boolean>(false)

function closeMenu(): void {
  menuOpen.value = false
}
</script>

<template>
  <v-badge
    :model-value="!!selectedItems"
    class="w-100"
    color="warning"
    :content="selectedItems"
    offset-x="5"
  >
    <v-menu v-model="menuOpen" :close-on-content-click="false">
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          class="w-100 filter-button show-more-button"
          :class="{ expanded: menuOpen, active: menuOpen }"
          :append-icon="mdiChevronDown"
          variant="tonal"
          color="primary"
          spaced="end"
        >
          {{ name }}
        </v-btn>
      </template>
      <v-card class="pa-3 d-flex flex-column ga-3">
        <H4Title>{{ name }}</H4Title>
        <div v-if="showSelectAll || showReset" class="d-flex ga-3 justify-space-between">
          <v-btn
            v-if="showSelectAll"
            class="lowercase-button flex-1-1-0"
            variant="tonal"
            color="primary"
            @click="$emit('selectAll')"
          >
            {{ $t('podList.selectAll') }}
          </v-btn>
          <v-btn
            v-if="showReset"
            class="lowercase-button flex-1-1-0"
            variant="tonal"
            color="error"
            :disabled="!selectedItems"
            @click="$emit('reset')"
          >
            {{ $t('general.reset') }}
          </v-btn>
        </div>
        <div>
          <slot />
        </div>
        <v-btn class="lowercase-button" color="primary" variant="tonal" @click="closeMenu()">
          {{ $t('general.close') }}
        </v-btn>
      </v-card>
    </v-menu>
  </v-badge>
</template>

<style scoped>
button.filter-button:hover {
  color: rgb(var(--v-theme-secondary));
}

button.filter-button.active {
  color: rgb(var(--v-theme-success));
}
</style>
