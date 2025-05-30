<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import AlertPage from '@/pages/AlertPage.vue'
import MessageSnackbar from '@/components/MessageSnackbar.vue'
import SidebarComponent from '@/components/sidebar/SidebarComponent.vue'
import AppBar from './components/appbar/AppBar.vue'
import KeycloakService from '@/service/KeycloakService.js'
import useAppbar from '@/composables/useAppbar.js'

const loaded = ref(false)
const success = ref(false)
const { appbarRef } = useAppbar()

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
      <v-main id="main" v-if="appbarRef">
        <RouterView />
      </v-main>
      <MessageSnackbar />
    </template>
    <AlertPage v-if="loaded && !success" />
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
