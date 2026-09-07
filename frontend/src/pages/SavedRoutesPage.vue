<script setup lang="ts">
import { computed, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { mdiDelete, mdiMessageProcessingOutline } from '@mdi/js'
import useThemeName from '@/composables/useThemeName.ts'
import { useSavedRouteStore } from '@/stores/useSavedRouteStore.ts'
import H4Title from '@/components/general/titles/H4Title.vue'

const { name } = useThemeName()
const savedRouteStore = useSavedRouteStore()
const { savedRoutes } = storeToRefs(savedRouteStore)

savedRouteStore.loadData()

const oddClass = computed<string>(() => `odd-${name.value}`)

onUnmounted(() => {
  savedRouteStore.$reset()
  savedRouteStore.$dispose()
})
</script>

<template>
  <div class="flex-grow-1 ma-4">
    <H4Title>{{ $t('savedRoutes.title') }}</H4Title>
    <v-table class="mt-3 elevation-1 rounded" density="comfortable" hover>
      <thead>
        <tr>
          <th>{{ $t('general.number') }}</th>
          <th>{{ $t('general.date') }}</th>
          <th>{{ $t('general.route') }}</th>
          <th>{{ $t('general.actions') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(savedRoute, index) in savedRoutes"
          :key="savedRoute.route.id"
          :class="{ [oddClass]: !(index % 2) }"
        >
          <td class="w-0">
            <strong>{{ index }}</strong>
          </td>
          <td class="w-25">{{ savedRouteStore.formatDate(savedRoute.date) }}</td>
          <td class="name-cell" @click="savedRouteStore.navigateToRoute(savedRoute.route.id)">
            <strong>{{ savedRoute.route.name }}</strong>
          </td>
          <td>
            <v-tooltip :text="$t('savedRoutes.deleteRoute')" location="top" open-delay="500">
              <template #activator="{ props }">
                <v-icon-btn
                  v-bind="props"
                  :class="{ [oddClass]: !(index % 2) }"
                  :icon="mdiDelete"
                  color="error"
                  variant="text"
                  @click="savedRouteStore.deleteRoute(savedRoute.route.id)"
                />
              </template>
            </v-tooltip>
            <v-tooltip :text="$t('savedRoutes.sendFeedback')" location="top" open-delay="500">
              <template #activator="{ props }">
                <v-icon-btn
                  v-bind="props"
                  :class="{ [oddClass]: !(index % 2) }"
                  :icon="mdiMessageProcessingOutline"
                  color="info"
                  variant="text"
                />
              </template>
            </v-tooltip>
          </td>
        </tr>
      </tbody>
    </v-table>
  </div>
</template>

<style scoped>
.name-cell:hover {
  cursor: pointer;
  text-decoration: underline;
}
</style>
