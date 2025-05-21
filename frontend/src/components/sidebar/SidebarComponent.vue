<script setup>
import SidebarRow from '@/components/sidebar/SidebarRow.vue'
import { useSidebarStore } from '@/stores/useSidebarStore.js'
import { mdiHome, mdiMap, mdiUpload } from '@mdi/js'

const sidebarStore = useSidebarStore()

const content = [
  { title: 'Home', icon: mdiHome, path: '/home' },
  { title: 'Create Mission', icon: mdiMap, path: '/mission/new' },
  { title: 'Import', icon: mdiUpload, path: '/import' },
]
</script>

<template>
  <v-navigation-drawer id="drawer" :rail="sidebarStore.rail" permanent>
    <v-list density="default">
      <SidebarRow v-for="row in content" :key="row.path" :icon="row.icon" :path="row.path">
        {{ row.title }}
      </SidebarRow>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
h3 {
  margin-top: 8px;
  margin-bottom: 8px;
}

#drawer {
  z-index: 999;
}
</style>
