<script setup lang="ts">
import { computed, type Ref } from 'vue'
import { useDisplay } from 'vuetify/framework'
import { storeToRefs } from 'pinia'
import { mdiFilterVariant } from '@mdi/js'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import H4Title from '@/components/general/titles/H4Title.vue'

interface Filter {
  key: string
  model: Ref<[number, number]>
}

const routeOverviewStore = useRouteOverviewStore()
const { technicalLevelFilter, riskLevelFilter } = storeToRefs(routeOverviewStore)
const { mdAndUp } = useDisplay()

const filters: Filter[] = [
  { key: 'technicalLevel', model: technicalLevelFilter },
  { key: 'riskLevel', model: riskLevelFilter },
]

const filterActive = computed<boolean>(() => {
  return filters.some((filter) => filter.model.value[0] !== 1 || filter.model.value[1] !== 5)
})

function resetFilters(): void {
  filters.forEach((filter) => (filter.model.value = [1, 5]))
}
</script>

<template>
  <div class="text-end">
    <v-badge :model-value="filterActive" dot color="warning">
      <v-menu location="bottom end" :close-on-content-click="false">
        <template #activator="{ props }">
          <v-btn
            v-if="mdAndUp"
            v-bind="props"
            color="primary"
            variant="tonal"
            :prepend-icon="mdiFilterVariant"
          >
            {{ $t('routeOverview.filterPods') }}
          </v-btn>
          <v-icon-btn
            v-else
            v-bind="props"
            color="primary"
            variant="tonal"
            rounded="lg"
            :icon="mdiFilterVariant"
          />
        </template>
        <template #default>
          <v-card class="pa-3 filter-container d-flex flex-column ga-3">
            <template v-for="filter in filters" :key="filter.key">
              <div class="d-flex flex-column ga-1">
                <H4Title>{{ $t(`fieldNames.${filter.key}`) }}</H4Title>
                <v-range-slider
                  v-model="filter.model.value"
                  hide-details
                  :min="1"
                  :max="5"
                  :step="1"
                  show-ticks="always"
                  color="secondary"
                >
                  <template #prepend>
                    <div class="unselectable mr-2">1</div>
                  </template>
                  <template #append>
                    <div class="unselectable ml-2">5</div>
                  </template>
                </v-range-slider>
              </div>
              <v-divider />
            </template>
            <v-btn
              class="lowercase-button"
              color="error"
              variant="tonal"
              :disabled="!filterActive"
              @click="resetFilters()"
            >
              {{ $t('general.reset') }}
            </v-btn>
          </v-card>
        </template>
      </v-menu>
    </v-badge>
  </div>
</template>

<style scoped>
.filter-container {
  width: 20vw;
}

@media (max-width: 840px) {
  .filter-container {
    width: 75vw;
  }
}
</style>
