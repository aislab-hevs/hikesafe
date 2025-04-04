<script setup>
import { ref } from 'vue'
import SidebarRow from '@/components/sidebar/SidebarRow.vue'

const rail = ref(false)

const content = [
  { title: 'Home', icon: 'home', path: '/home' },
  { title: 'Missions', icon: 'map', path: '/missions' },
]
</script>

<template>
  <v-navigation-drawer id="drawer" :rail="rail" permanent @click="rail = false">
    <v-list-item>
      <template #title>
        <h3>HikeSafe</h3>
      </template>
    </v-list-item>

    <v-divider />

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
