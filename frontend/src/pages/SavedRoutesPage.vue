<script setup>
import { computed, onBeforeMount, ref } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import { useRouter } from 'vue-router'
import { mdiDelete, mdiMessageProcessingOutline } from '@mdi/js'
import { useTheme } from 'vuetify'
import useSnackbar from '@/composables/useSnackbar.js'

const router = useRouter()
const savedRoutes = ref([])
const theme = useTheme()
const { sendMessage, sendErrorMessage } = useSnackbar()

onBeforeMount(async () => {
  savedRoutes.value = await HikeSafeService.getSavedRoutes()
})

function formatDate(dateString) {
  const date = new Date(Date.parse(dateString))
  const formatedDate = date.toLocaleDateString('en-CH', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  })
  return formatedDate.replace('at', '-')
}

function navigateToRoute(id) {
  router.push(`/route/${id}`)
}

async function deleteRoute(id) {
  try {
    await HikeSafeService.deleteSavedRoute(id)
    const index = savedRoutes.value.find((route) => route.id === id)
    savedRoutes.value.splice(index, 1)
    sendMessage('Route deleted successfully.')
  } catch {
    sendErrorMessage('Something went wrong while deleting the route.')
  }
}

const oddClass = computed(() => {
  const name = theme.global.current.value.dark ? 'dark' : 'light'
  return `odd-${name}`
})
</script>

<template>
  <div id="root">
    <h4>Saved Routes</h4>
    <v-table class="mt-3 elevation-1 rounded" density="comfortable" hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Date</th>
          <th>Route</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(route, index) in savedRoutes"
          :key="route.id"
          :class="{ [oddClass]: !index % 2 }"
        >
          <td style="width: 0">
            <strong>{{ index }}</strong>
          </td>
          <td style="width: 25%">{{ formatDate(route.date) }}</td>
          <td @click="navigateToRoute(route.id)" class="name-cell">
            <strong>{{ route.name }}</strong>
          </td>
          <td>
            <v-tooltip text="Delete Route" location="top" open-delay="500">
              <template #activator="{ props }">
                <v-icon-btn
                  :class="{ [oddClass]: !index % 2 }"
                  :icon="mdiDelete"
                  color="error"
                  variant="text"
                  @click="deleteRoute(route.id)"
                  v-bind="props"
                />
              </template>
            </v-tooltip>
            <v-tooltip text="Send Feedback" location="top" open-delay="500">
              <template #activator="{ props }">
                <v-icon-btn
                  :class="{ [oddClass]: !index % 2 }"
                  :icon="mdiMessageProcessingOutline"
                  color="info"
                  variant="text"
                  v-bind="props"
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
#root {
  margin: 1rem;
  flex-grow: 1;
}

.odd-dark {
  background-color: rgb(var(--v-theme-surface-lighten-1));
}

.odd-light {
  background-color: rgb(var(--v-theme-surface-darken-1));
}

.name-cell:hover {
  cursor: pointer;
  text-decoration: underline;
}
</style>
