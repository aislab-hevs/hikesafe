<script setup>
import { RouterView } from 'vue-router'
import SidebarComponent from '@/components/sidebar/SidebarComponent.vue'
</script>

<template>
  <v-app id="app-root">
    <SidebarComponent />
    <v-main id="main">
      <RouterView />
    </v-main>
  </v-app>
</template>

<style scoped>
#app-root {
  overflow-y: hidden;
}

#main {
  display: flex;
  flex-direction: column;
}
</style>
