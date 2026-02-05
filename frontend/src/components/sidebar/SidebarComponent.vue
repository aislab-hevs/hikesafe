<script setup lang="ts">
import { computed } from 'vue'
import { mdiHome, mdiMap, mdiMapMarker, mdiUpload } from '@mdi/js'
import ROLE from '@/lib/role.ts'
import KeycloakService from '@/service/KeycloakService.ts'
import { useSidebarStore } from '@/stores/useSidebarStore.ts'
import SidebarRow from '@/components/sidebar/SidebarRow.vue'

const sidebarStore = useSidebarStore()

const content = computed<{ key: string; icon: string; path: string }[]>(() => {
  const items = [{ key: 'home', icon: mdiHome, path: '/home' }]

  // Show more options for admins
  if (KeycloakService.userRole.value === ROLE.ADMIN) {
    items.push(
      ...[
        { key: 'missions', icon: mdiMap, path: '/missions' },
        { key: 'pods', icon: mdiMapMarker, path: '/pods' },
        { key: 'import', icon: mdiUpload, path: '/import' },
      ],
    )
  }

  return items
})
</script>

<template>
  <v-navigation-drawer id="drawer" :rail="sidebarStore.rail" permanent>
    <v-list density="default">
      <SidebarRow v-for="row in content" :key="row.path" :icon="row.icon" :path="row.path">
        {{ $t(`sidebar.${row.key}`) }}
      </SidebarRow>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
#drawer {
  z-index: 999;
}
</style>
