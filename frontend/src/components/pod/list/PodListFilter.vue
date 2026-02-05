<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import H3Title from '@/components/general/titles/H3Title.vue'
import PodListFilterButtonBaseLevel from '@/components/pod/list/filter-buttons/PodListFilterButtonBaseLevel.vue'
import PodListFilterButtonStatus from '@/components/pod/list/filter-buttons/PodListFilterButtonStatus.vue'
import PodListFilterButtonType from '@/components/pod/list/filter-buttons/PodListFilterButtonType.vue'
import PodListFilterButtonUser from '@/components/pod/list/filter-buttons/PodListFilterButtonUser.vue'

const podListStore = usePodListStore()
const { activeFilters } = storeToRefs(podListStore)
</script>

<template>
  <v-menu :close-on-content-click="false">
    <template #activator="{ props }">
      <v-badge
        v-bind="props"
        :model-value="!!activeFilters || false"
        color="warning"
        :content="activeFilters"
      >
        <v-btn color="primary">{{ $t('general.filter') }}</v-btn>
      </v-badge>
    </template>
    <v-card class="pa-3">
      <H3Title>{{ $t('general.filter') }}</H3Title>
      <v-divider class="mt-2 mb-3" />
      <div class="filter-container ga-3">
        <PodListFilterButtonType @update:model-value="podListStore.applyTypeFilter" />
        <PodListFilterButtonStatus @update:model-value="podListStore.applyStatusFilter" />
        <PodListFilterButtonUser @update:model-value="podListStore.applyUserFilter" />
        <PodListFilterButtonBaseLevel
          level="technicalLevel"
          @update:model-value="(value) => podListStore.applyLevelFilter('technicalLevel', value)"
        />
        <PodListFilterButtonBaseLevel
          level="riskLevel"
          @update:model-value="(value) => podListStore.applyLevelFilter('riskLevel', value)"
        />
      </div>
    </v-card>
  </v-menu>
</template>

<style scoped>
.filter-container {
  width: 50vw;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

button.filter-button:hover {
  color: rgb(var(--v-theme-secondary)) !important;
}
</style>
