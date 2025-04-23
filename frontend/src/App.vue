<script setup>
import { RouterView } from 'vue-router'
import SidebarComponent from '@/components/sidebar/SidebarComponent.vue'
import AppBar from './components/appbar/AppBar.vue'
import KeycloakService from '@/service/KeycloakService.js'
import AlertView from '@/views/AlertView.vue'
import { ref } from 'vue'
import MessageSnackbar from '@/components/MessageSnackbar.vue'

const loaded = ref(false)
const success = ref(false)

KeycloakService.initKeycloak(
  () => {
    loaded.value = true
    success.value = true
  },
  () => (loaded.value = true),
)
</script>

<template>
  <v-app id="app-root">
    <template v-if="success">
      <AppBar />
      <SidebarComponent />
      <v-main id="main">
        <RouterView />
      </v-main>
      <MessageSnackbar />
    </template>
    <AlertView v-if="loaded && !success" />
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
