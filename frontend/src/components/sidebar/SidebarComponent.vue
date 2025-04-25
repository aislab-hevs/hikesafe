<script setup>
import SidebarRow from '@/components/sidebar/SidebarRow.vue'
import { useSidebarStore } from '@/stores/useSidebarStore.js'

const sidebarStore = useSidebarStore()

const content = [
  { title: 'Home', icon: 'home', path: '/home' },
  { title: 'Missions', icon: 'map', path: '/missions' },
  { title: 'Import', icon: 'upload', path: '/import' },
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
